import { t, type Copy } from "@/lib/i18n";
import type { Lang, SiteSettings } from "@/lib/types";

export const EDITABLE_COPY_KEYS = [
  "home",
  "products",
  "about",
  "contact",
  "call",
  "whatsapp",
  "enquire",
  "featured",
  "brands",
  "categories",
  "allProducts",
  "askPrice",
  "hours",
  "address",
  "phone",
  "sendEnquiry",
  "sendingEnquiry",
  "yourName",
  "yourPhone",
  "yourEmail",
  "yourMessage",
  "enquirySent",
  "enquiryError",
  "relatedProduct",
  "gallery",
  "english",
  "punjabi",
  "openMap",
  "browse",
  "noProducts",
  "backToProducts",
] as const;

export type EditableCopyKey = (typeof EDITABLE_COPY_KEYS)[number];

export const COPY_LABELS: Record<EditableCopyKey, string> = {
  home: "Home link",
  products: "Products link",
  about: "About link",
  contact: "Contact link",
  call: "Call button",
  whatsapp: "WhatsApp button",
  enquire: "Enquire label",
  featured: "Featured heading",
  brands: "Brands heading",
  categories: "Categories heading",
  allProducts: "All products label",
  askPrice: "Ask for price",
  hours: "Opening hours label",
  address: "Address label",
  phone: "Phone label",
  sendEnquiry: "Send enquiry button",
  sendingEnquiry: "Sending enquiry button",
  yourName: "Name field",
  yourPhone: "Phone field",
  yourEmail: "Email field",
  yourMessage: "Message field",
  enquirySent: "Enquiry success message",
  enquiryError: "Enquiry error message",
  relatedProduct: "Product label in enquiry",
  gallery: "Gallery heading",
  english: "English button",
  punjabi: "Punjabi button",
  openMap: "Open map link",
  browse: "Browse products button",
  noProducts: "Empty category message",
  backToProducts: "Back to products link",
};

function asRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "string") out[key] = item;
  }
  return out;
}

export function mergeCopy(lang: Lang, settings: SiteSettings): Copy {
  const base = t(lang);
  const overrides = asRecord(lang === "pa" ? settings.copy_pa : settings.copy_en);
  const next = { ...base };
  for (const key of EDITABLE_COPY_KEYS) {
    const value = overrides[key]?.trim();
    if (value) next[key] = value;
  }
  return next;
}

export function copyValue(settings: SiteSettings, lang: Lang, key: EditableCopyKey) {
  return mergeCopy(lang, settings)[key];
}
