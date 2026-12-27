import { demoBrands, demoCategories, demoGallery, demoProducts, demoSettings } from "./demo";
import { resolveMapUrl } from "./maps";
import { hasSupabaseEnv } from "./supabase/env";
import type { Brand, Category, GalleryImage, Product, ProductImage, SiteSettings } from "./types";

async function db() {
  const { createClient } = await import("./supabase/server");
  return createClient();
}

const SETTINGS_COLUMNS =
  "id, store_name, address_en, address_pa, phone, whatsapp, hours_en, hours_pa, hero_kicker_en, hero_kicker_pa, hero_title_en, hero_title_pa, hero_text_en, hero_text_pa, about_en, about_pa, map_url";

const OLD_HERO_TEXT_EN =
  "Agricultural supplies, sanitaryware, electrical goods, and everyday hardware. Visit the shop, call, or send an enquiry.";
const OLD_HERO_TEXT_PA =
  "ਖੇਤੀਬਾੜੀ ਦਾ ਸਮਾਨ, ਸੈਨੀਟਰੀਵੇਅਰ, ਬਿਜਲੀ ਦਾ ਸਮਾਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਹਾਰਡਵੇਅਰ। ਦੁਕਾਨ ਆਓ, ਫ਼ੋਨ ਕਰੋ ਜਾਂ ਪੁੱਛਗਿੱਛ ਭੇਜੋ।";
const OLD_HOURS_EN = "9:00 AM to 7:00 PM, all 7 days";
const OLD_HOURS_PA = "ਸਵੇਰੇ 9 ਵਜੇ ਤੋਂ ਸ਼ਾਮ 7 ਵਜੇ ਤੱਕ, ਹਫ਼ਤੇ ਦੇ ਸੱਤੇ ਦਿਨ";

function withPublicSettings(settings: SiteSettings): SiteSettings {
  return {
    ...settings,
    map_url: resolveMapUrl(settings.map_url),
    hero_text_en: settings.hero_text_en === OLD_HERO_TEXT_EN ? demoSettings.hero_text_en : settings.hero_text_en,
    hero_text_pa: settings.hero_text_pa === OLD_HERO_TEXT_PA ? demoSettings.hero_text_pa : settings.hero_text_pa,
    hours_en: settings.hours_en === OLD_HOURS_EN ? demoSettings.hours_en : settings.hours_en,
    hours_pa: settings.hours_pa === OLD_HOURS_PA ? demoSettings.hours_pa : settings.hours_pa,
  };
}

export async function getSettings(): Promise<SiteSettings> {
  if (!hasSupabaseEnv()) return demoSettings;
  const supabase = await db();
  const withCopy = await supabase
    .from("site_settings")
    .select(`${SETTINGS_COLUMNS}, copy_en, copy_pa`)
    .eq("id", 1)
    .maybeSingle();
  if (!withCopy.error && withCopy.data) {
    return withPublicSettings(withCopy.data as SiteSettings);
  }

  const fallback = await supabase.from("site_settings").select(SETTINGS_COLUMNS).eq("id", 1).maybeSingle();
  if (fallback.error || !fallback.data) return demoSettings;
  return withPublicSettings(fallback.data as SiteSettings);
}

export async function siteCopyColumnsReady() {
  if (!hasSupabaseEnv()) return false;
  const supabase = await db();
  const { error } = await supabase.from("site_settings").select("copy_en").eq("id", 1).maybeSingle();
  return !error;
}

export async function getCategories(includeHidden = false): Promise<Category[]> {
  if (!hasSupabaseEnv()) return demoCategories;
  const supabase = await db();
  let query = supabase.from("categories").select("*").order("sort_order");
  if (!includeHidden) query = query.eq("published", true);
  const { data, error } = await query;
  if (error || !data) return includeHidden ? [] : demoCategories;
  return data as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) ?? null;
}

function attachImages(products: Omit<Product, "images">[], images: ProductImage[]): Product[] {
  return products.map((product) => ({
    ...product,
    price: product.price == null ? null : Number(product.price),
    images: images
      .filter((image) => image.product_id === product.id)
      .sort((a, b) => a.sort_order - b.sort_order),
  }));
}

export async function getProducts(options?: {
  categoryId?: string;
  featured?: boolean;
  includeHidden?: boolean;
}): Promise<Product[]> {
  if (!hasSupabaseEnv()) {
    return demoProducts.filter((product) => {
      if (options?.categoryId && product.category_id !== options.categoryId) return false;
      if (options?.featured && !product.featured) return false;
      return true;
    });
  }

  const supabase = await db();
  let query = supabase.from("products").select("*").order("sort_order");
  if (!options?.includeHidden) query = query.eq("published", true);
  if (options?.categoryId) query = query.eq("category_id", options.categoryId);
  if (options?.featured) query = query.eq("featured", true);
  const { data, error } = await query;
  if (error || !data) return [];

  const ids = data.map((row) => row.id as string);
  let images: ProductImage[] = [];
  if (ids.length) {
    const imageQuery = await supabase.from("product_images").select("*").in("product_id", ids);
    images = (imageQuery.data ?? []) as ProductImage[];
  }
  return attachImages(data as Omit<Product, "images">[], images);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!hasSupabaseEnv()) {
    return demoProducts.find((product) => product.slug === slug) ?? null;
  }
  const supabase = await db();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  const imageQuery = await supabase.from("product_images").select("*").eq("product_id", data.id);
  return attachImages([data as Omit<Product, "images">], (imageQuery.data ?? []) as ProductImage[])[0];
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProducts({ includeHidden: true });
  return products.find((product) => product.id === id) ?? null;
}

export async function getBrands(includeHidden = false): Promise<Brand[]> {
  const fallback = includeHidden ? demoBrands : demoBrands.filter((brand) => brand.published);
  if (!hasSupabaseEnv()) return fallback;
  const supabase = await db();
  let query = supabase.from("brands").select("*").order("sort_order");
  if (!includeHidden) query = query.eq("published", true);
  const { data, error } = await query;
  if (error || !data) return fallback;
  return data as Brand[];
}

export async function brandsTableReady() {
  if (!hasSupabaseEnv()) return false;
  const supabase = await db();
  const { error } = await supabase.from("brands").select("id").limit(1);
  return !error;
}

export async function getGallery(includeHidden = false): Promise<GalleryImage[]> {
  if (!hasSupabaseEnv()) return demoGallery;
  const supabase = await db();
  let query = supabase.from("gallery_images").select("*").order("sort_order");
  if (!includeHidden) query = query.eq("published", true);
  const { data, error } = await query;
  if (error || !data) return includeHidden ? [] : demoGallery;
  return data as GalleryImage[];
}
