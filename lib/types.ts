export type Lang = "en" | "pa";

export type Profile = {
  id: string;
  email: string | null;
  role: "admin" | "customer";
};

export type SiteSettings = {
  store_name: string;
  address_en: string;
  address_pa: string;
  phone: string;
  whatsapp: string;
  hours_en: string;
  hours_pa: string;
  hero_kicker_en: string;
  hero_kicker_pa: string;
  hero_title_en: string;
  hero_title_pa: string;
  hero_text_en: string;
  hero_text_pa: string;
  about_en: string;
  about_pa: string;
  map_url: string;
  copy_en?: Record<string, string> | null;
  copy_pa?: Record<string, string> | null;
};

export type Category = {
  id: string;
  slug: string;
  name_en: string;
  name_pa: string;
  description_en: string;
  description_pa: string;
  sort_order: number;
  published: boolean;
  image_path: string | null;
};

export type ProductImage = {
  id: string;
  product_id: string;
  path: string;
  alt_en: string;
  alt_pa: string;
  sort_order: number;
};

export type Product = {
  id: string;
  category_id: string;
  slug: string;
  name_en: string;
  name_pa: string;
  description_en: string;
  description_pa: string;
  price: number | null;
  featured: boolean;
  published: boolean;
  sort_order: number;
  images: ProductImage[];
  category_slug?: string;
};

export type Brand = {
  id: string;
  name_en: string;
  name_pa: string;
  detail_en: string;
  detail_pa: string;
  logo_path: string | null;
  sort_order: number;
  published: boolean;
};

export type GalleryImage = {
  id: string;
  path: string;
  caption_en: string;
  caption_pa: string;
  sort_order: number;
  published: boolean;
};

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  product_id: string | null;
  locale: string;
  created_at: string;
  read_at: string | null;
};
