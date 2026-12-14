import { demoCategories, demoGallery, demoProducts, demoSettings } from "./demo";
import { hasSupabaseEnv } from "./supabase/env";
import type { Category, Enquiry, GalleryImage, Product, ProductImage, SiteSettings } from "./types";

async function db() {
  const { createClient } = await import("./supabase/server");
  return createClient();
}

export async function getSettings(): Promise<SiteSettings> {
  if (!hasSupabaseEnv()) return demoSettings;
  const supabase = await db();
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error || !data) return demoSettings;
  return data as SiteSettings;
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

export async function getGallery(includeHidden = false): Promise<GalleryImage[]> {
  if (!hasSupabaseEnv()) return demoGallery;
  const supabase = await db();
  let query = supabase.from("gallery_images").select("*").order("sort_order");
  if (!includeHidden) query = query.eq("published", true);
  const { data, error } = await query;
  if (error || !data) return includeHidden ? [] : demoGallery;
  return data as GalleryImage[];
}

export async function getEnquiries(): Promise<Enquiry[]> {
  if (!hasSupabaseEnv()) return [];
  const supabase = await db();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as Enquiry[];
}
