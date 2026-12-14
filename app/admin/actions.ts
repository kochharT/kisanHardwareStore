"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { newImagePath, readImage } from "@/lib/upload";

export type ActionResult = { ok: true } | { ok: false; error: string };

function str(formData: FormData, key: string, max = 200) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

function checked(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function refresh() {
  revalidatePath("/", "layout");
  revalidatePath("/admin");
}

async function adminClient() {
  if (!hasSupabaseEnv()) throw new Error("Supabase is not configured.");
  await requireAdmin();
  return createClient();
}

async function storeImage(folder: string, file: File) {
  const image = await readImage(file);
  const path = newImagePath(folder, image.ext);
  const supabase = await adminClient();
  const { error } = await supabase.storage.from("site-images").upload(path, image.bytes, {
    contentType: image.contentType,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  return path;
}

export async function saveSettings(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const mapUrl = str(formData, "map_url", 400);
  const { error } = await supabase.from("site_settings").upsert({
    id: 1,
    store_name: str(formData, "store_name", 80) || "Kisan Hardware Store",
    address_en: str(formData, "address_en", 240),
    address_pa: str(formData, "address_pa", 240),
    phone: str(formData, "phone", 30),
    whatsapp: str(formData, "whatsapp", 30),
    hours_en: str(formData, "hours_en", 120),
    hours_pa: str(formData, "hours_pa", 120),
    hero_kicker_en: str(formData, "hero_kicker_en", 80),
    hero_kicker_pa: str(formData, "hero_kicker_pa", 80),
    hero_title_en: str(formData, "hero_title_en", 160),
    hero_title_pa: str(formData, "hero_title_pa", 160),
    hero_text_en: str(formData, "hero_text_en", 500),
    hero_text_pa: str(formData, "hero_text_pa", 500),
    about_en: str(formData, "about_en", 2000),
    about_pa: str(formData, "about_pa", 2000),
    map_url: mapUrl.startsWith("https://") ? mapUrl : "",
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
  refresh();
}

export async function saveCategory(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const id = str(formData, "id", 80);
  const nameEn = str(formData, "name_en", 80);
  if (!nameEn) throw new Error("English name is required.");
  const payload = {
    slug: slugify(str(formData, "slug", 80) || nameEn),
    name_en: nameEn,
    name_pa: str(formData, "name_pa", 80),
    description_en: str(formData, "description_en", 400),
    description_pa: str(formData, "description_pa", 400),
    sort_order: Number.parseInt(str(formData, "sort_order", 8), 10) || 0,
    published: checked(formData, "published"),
  };

  if (id) {
    const { error } = await supabase.from("categories").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("categories").insert(payload);
    if (error) throw new Error(error.message);
  }

  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    const categoryId = id || (await latestId(supabase, "categories", payload.slug));
    if (categoryId) {
      const path = await storeImage(`categories/${categoryId}`, file);
      const { error } = await supabase.from("categories").update({ image_path: path }).eq("id", categoryId);
      if (error) throw new Error(error.message);
    }
  }
  refresh();
}

async function latestId(
  supabase: Awaited<ReturnType<typeof createClient>>,
  table: "categories" | "products",
  slug: string,
) {
  const { data } = await supabase.from(table).select("id").eq("slug", slug).maybeSingle();
  return data?.id as string | undefined;
}

export async function deleteCategory(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const id = str(formData, "id", 80);
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

export async function saveProduct(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const id = str(formData, "id", 80);
  const nameEn = str(formData, "name_en", 120);
  if (!nameEn) throw new Error("English name is required.");
  const priceRaw = str(formData, "price", 20);
  const price = priceRaw === "" ? null : Number(priceRaw);
  const payload = {
    category_id: str(formData, "category_id", 80),
    slug: slugify(str(formData, "slug", 80) || nameEn),
    name_en: nameEn,
    name_pa: str(formData, "name_pa", 120),
    description_en: str(formData, "description_en", 2000),
    description_pa: str(formData, "description_pa", 2000),
    price: price != null && Number.isFinite(price) ? price : null,
    featured: checked(formData, "featured"),
    published: checked(formData, "published"),
    sort_order: Number.parseInt(str(formData, "sort_order", 8), 10) || 0,
    updated_at: new Date().toISOString(),
  };

  let productId = id;
  if (id) {
    const { error } = await supabase.from("products").update(payload).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data, error } = await supabase.from("products").insert(payload).select("id").single();
    if (error) throw new Error(error.message);
    productId = data.id as string;
  }

  const file = formData.get("image");
  if (productId && file instanceof File && file.size > 0) {
    const path = await storeImage(`products/${productId}`, file);
    const { error } = await supabase.from("product_images").insert({
      product_id: productId,
      path,
      alt_en: nameEn,
      alt_pa: payload.name_pa,
      sort_order: 1,
    });
    if (error) throw new Error(error.message);
  }

  refresh();
  if (!id && productId) redirect(`/admin/products/${productId}`);
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const { error } = await supabase.from("products").delete().eq("id", str(formData, "id", 80));
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin/products");
}

export async function deleteProductImage(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const id = str(formData, "id", 80);
  const path = str(formData, "path", 240);
  const { error } = await supabase.from("product_images").delete().eq("id", id);
  if (error) throw new Error(error.message);
  if (path && !path.startsWith("/")) {
    await supabase.storage.from("site-images").remove([path]);
  }
  refresh();
}

export async function saveGalleryImage(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose an image.");
  const path = await storeImage("gallery", file);
  const { error } = await supabase.from("gallery_images").insert({
    path,
    caption_en: str(formData, "caption_en", 160),
    caption_pa: str(formData, "caption_pa", 160),
    sort_order: Number.parseInt(str(formData, "sort_order", 8), 10) || 0,
    published: checked(formData, "published"),
  });
  if (error) throw new Error(error.message);
  refresh();
}

export async function updateGalleryImage(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const { error } = await supabase
    .from("gallery_images")
    .update({
      caption_en: str(formData, "caption_en", 160),
      caption_pa: str(formData, "caption_pa", 160),
      sort_order: Number.parseInt(str(formData, "sort_order", 8), 10) || 0,
      published: checked(formData, "published"),
    })
    .eq("id", str(formData, "id", 80));
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteGalleryImage(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const path = str(formData, "path", 240);
  const { error } = await supabase.from("gallery_images").delete().eq("id", str(formData, "id", 80));
  if (error) throw new Error(error.message);
  if (path && !path.startsWith("/")) {
    await supabase.storage.from("site-images").remove([path]);
  }
  refresh();
}

export async function markEnquiryRead(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ read_at: new Date().toISOString() })
    .eq("id", str(formData, "id", 80));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/enquiries");
}

export async function deleteEnquiry(formData: FormData): Promise<void> {
  const supabase = await adminClient();
  const { error } = await supabase.from("enquiries").delete().eq("id", str(formData, "id", 80));
  if (error) throw new Error(error.message);
  revalidatePath("/admin/enquiries");
}
