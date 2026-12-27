import type { Lang } from "./types";

export const LANG_COOKIE = "kisan_lang";

export function isLang(value: string | undefined | null): value is Lang {
  return value === "en" || value === "pa";
}

export function pick(lang: Lang, english: string, punjabi: string | null | undefined) {
  if (lang === "pa" && punjabi && punjabi.trim()) return punjabi;
  return english;
}

const en = {
  home: "Home",
  products: "Products",
  about: "About",
  contact: "Contact",
  call: "Call",
  whatsapp: "WhatsApp",
  visit: "Visit the shop",
  since1975: "Since 1975",
  contactLead: "Call or WhatsApp the shop. We can help with products, price, and stock.",
  viewProduct: "View details",
  featured: "Featured items",
  brands: "Brands we deal with",
  categories: "Shop by category",
  allProducts: "All products",
  askPrice: "Ask for price",
  hours: "Opening hours",
  address: "Address",
  phone: "Phone",
  gallery: "From the shop",
  language: "Language",
  english: "English",
  punjabi: "ਪੰਜਾਬੀ",
  openMap: "Open in maps",
  browse: "Browse products",
  noProducts: "No products in this category yet.",
  backToProducts: "Back to products",
  admin: "Admin",
  login: "Sign in",
  email: "Email",
  password: "Password",
  signOut: "Sign out",
  heroFallback: "Agricultural, sanitary, electrical, and hardware supplies",
};

const pa: typeof en = {
  home: "ਘਰ",
  products: "ਸਮਾਨ",
  about: "ਸਾਡੇ ਬਾਰੇ",
  contact: "ਸੰਪਰਕ",
  call: "ਫ਼ੋਨ ਕਰੋ",
  whatsapp: "ਵਟਸਐਪ",
  visit: "ਦੁਕਾਨ ਆਓ",
  since1975: "1975 ਤੋਂ",
  contactLead: "ਦੁਕਾਨ ਨੂੰ ਫ਼ੋਨ ਕਰੋ ਜਾਂ ਵਟਸਐਪ ਭੇਜੋ। ਅਸੀਂ ਸਮਾਨ, ਕੀਮਤ ਅਤੇ ਸਟਾਕ ਬਾਰੇ ਮਦਦ ਕਰਾਂਗੇ।",
  viewProduct: "ਵੇਰਵਾ ਵੇਖੋ",
  featured: "ਖਾਸ ਸਮਾਨ",
  brands: "ਜਿਨ੍ਹਾਂ ਬ੍ਰਾਂਡਾਂ ਨਾਲ ਅਸੀਂ ਕੰਮ ਕਰਦੇ ਹਾਂ",
  categories: "ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਵੇਖੋ",
  allProducts: "ਸਾਰਾ ਸਮਾਨ",
  askPrice: "ਕੀਮਤ ਪੁੱਛੋ",
  hours: "ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
  address: "ਪਤਾ",
  phone: "ਫ਼ੋਨ",
  gallery: "ਦੁਕਾਨ ਤੋਂ",
  language: "ਭਾਸ਼ਾ",
  english: "English",
  punjabi: "ਪੰਜਾਬੀ",
  openMap: "ਨਕਸ਼ੇ ਵਿੱਚ ਖੋਲ੍ਹੋ",
  browse: "ਸਮਾਨ ਵੇਖੋ",
  noProducts: "ਇਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਹਾਲੇ ਕੋਈ ਸਮਾਨ ਨਹੀਂ।",
  backToProducts: "ਸਮਾਨ ਵੱਲ ਵਾਪਸ",
  admin: "ਐਡਮਿਨ",
  login: "ਸਾਈਨ ਇਨ",
  email: "ਈਮੇਲ",
  password: "ਪਾਸਵਰਡ",
  signOut: "ਸਾਈਨ ਆਉਟ",
  heroFallback: "ਖੇਤੀਬਾੜੀ, ਸੈਨੀਟਰੀ, ਬਿਜਲੀ ਅਤੇ ਹਾਰਡਵੇਅਰ ਸਮਾਨ",
};

export type Copy = typeof en;

export function t(lang: Lang): Copy {
  return lang === "pa" ? pa : en;
}

export function formatPrice(lang: Lang, price: number | null, askPrice = t(lang).askPrice) {
  if (price == null) return askPrice;
  return new Intl.NumberFormat(lang === "pa" ? "pa-IN" : "en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}
