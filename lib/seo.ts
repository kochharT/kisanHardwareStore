import type { Metadata } from "next";
import type { Category, Product, SiteSettings } from "@/lib/types";
import { imageSrc } from "@/lib/images";

export const STORE_DESCRIPTION =
  "Kisan Hardware Store on Main road, Badhni Kalan, Moga sells agricultural tools, sanitaryware, electrical supplies, and general hardware for homes and farms.";

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/\/$/, "")}`;
  const preview = process.env.VERCEL_URL?.trim();
  if (preview) return `https://${preview.replace(/\/$/, "")}`;
  return "http://localhost:3002";
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_IN",
      siteName: "Kisan Hardware Store",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function storeJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: settings.store_name,
    description: settings.about_en || STORE_DESCRIPTION,
    foundingDate: "1975",
    url: siteUrl(),
    telephone: settings.phone,
    image: absoluteUrl("/icon.png"),
    logo: absoluteUrl("/icon.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address_en,
      addressLocality: "Badhni Kalan",
      addressRegion: "Punjab",
      postalCode: "142037",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Place", name: "Badhni Kalan" },
      { "@type": "City", name: "Moga" },
      { "@type": "State", name: "Punjab" },
    ],
    openingHours: "Mo-Su 08:00-19:00",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "19:00",
    },
    hasMap: settings.map_url || undefined,
    currenciesAccepted: "INR",
    priceRange: "₹",
  };
}

export function productJsonLd(product: Product, settings: SiteSettings) {
  const image = imageSrc(product.images[0]?.path);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name_en,
    description: product.description_en,
    image: image ? absoluteUrl(image) : absoluteUrl("/icon.png"),
    brand: { "@type": "Brand", name: settings.store_name },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: "INR",
      ...(product.price == null ? {} : { price: product.price.toFixed(2) }),
      availability: "https://schema.org/InStoreOnly",
      seller: { "@type": "HardwareStore", name: settings.store_name },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function categoryDescription(category: Category) {
  return `${category.name_en} at Kisan Hardware Store, Badhni Kalan, Moga. ${category.description_en}`;
}
