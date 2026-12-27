"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { savePreviewSection } from "@/app/admin/actions";
import { COPY_LABELS, EDITABLE_COPY_KEYS, type EditableCopyKey } from "@/lib/copy";
import { t } from "@/lib/i18n";
import type { Brand, Category, GalleryImage, Product, SiteSettings } from "@/lib/types";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const COPY_GROUPS: Record<string, EditableCopyKey[]> = {
  "copy:nav": ["home", "products", "about", "contact"],
  "copy:language": ["english", "punjabi"],
  "copy:call": ["call"],
  "copy:whatsapp": ["whatsapp"],
  "copy:browse": ["browse"],
  "copy:categories": ["categories"],
  "copy:featured": ["featured"],
  "copy:brands": ["brands"],
  "copy:allProducts": ["allProducts"],
  "copy:gallery": ["gallery"],
  "copy:about": ["about"],
  "copy:contact": ["contact", "address", "hours", "phone"],
  "copy:openMap": ["openMap"],
  "copy:enquire": ["enquire"],
  "copy:noProducts": ["noProducts"],
  "copy:backToProducts": ["backToProducts"],
  "copy:askPrice": ["askPrice"],
  "copy:enquiry": [
    "yourName",
    "yourPhone",
    "yourEmail",
    "yourMessage",
    "relatedProduct",
    "sendEnquiry",
    "sendingEnquiry",
    "enquirySent",
    "enquiryError",
    "whatsapp",
  ],
  "copy:all": [...EDITABLE_COPY_KEYS],
};

function previewSrc(path: string) {
  const url = new URL(path, "http://local.preview");
  url.searchParams.set("preview", "1");
  return `${url.pathname}${url.search}`;
}

function copyDefault(lang: "en" | "pa", settings: SiteSettings, key: EditableCopyKey) {
  const stored = lang === "pa" ? settings.copy_pa : settings.copy_en;
  const value = stored && typeof stored === "object" ? stored[key] : "";
  return value?.trim() || t(lang)[key];
}

function Field({
  label,
  name,
  defaultValue,
  area,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  area?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm font-bold">
      {label}
      {area ? (
        <textarea
          name={name}
          defaultValue={defaultValue ?? ""}
          rows={3}
          className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
        />
      ) : (
        <input
          name={name}
          defaultValue={defaultValue ?? ""}
          className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
        />
      )}
    </label>
  );
}

export function VisualEditor({
  settings,
  categories,
  products,
  gallery,
  brands,
  copyReady,
}: {
  settings: SiteSettings;
  categories: Category[];
  products: Product[];
  gallery: GalleryImage[];
  brands: Brand[];
  copyReady: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [path, setPath] = useState("/");
  const [section, setSection] = useState<string | null>(null);
  const [frameKey, setFrameKey] = useState(0);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [opening, setOpening] = useState<string | null>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type !== "kisan-edit" || typeof event.data.id !== "string") return;
      setSection(event.data.id);
      setMessage("");
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const category = useMemo(
    () => categories.find((item) => section === `category:${item.id}`),
    [categories, section],
  );
  const product = useMemo(
    () => products.find((item) => section === `product:${item.id}`),
    [products, section],
  );
  const image = useMemo(
    () => gallery.find((item) => section === `gallery:${item.id}`),
    [gallery, section],
  );
  const brand = useMemo(
    () => brands.find((item) => section === `brand:${item.id}`),
    [brands, section],
  );

  function openPath(next: string) {
    setSection(null);
    setMessage("");
    if (next === path) return;
    setOpening(next);
    setPath(next);
  }

  async function onSave(formData: FormData) {
    setSaving(true);
    setMessage("");
    const result = await savePreviewSection(formData);
    setSaving(false);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    setMessage("Saved. Preview updated.");
    setFrameKey((value) => value + 1);
  }

  const title =
    section === "settings:store"
      ? "Store name"
      : section === "settings:hero"
        ? "Home banner"
        : section === "settings:about"
          ? "About text"
          : section === "settings:contact"
            ? "Contact details"
            : section?.startsWith("copy:")
              ? "Site labels"
              : category
                ? category.name_en
                : product
                  ? product.name_en
                  : image
                    ? "Gallery caption"
                    : brand
                      ? brand.name_en
                      : "Click a section";

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid gap-3">
        <div className="flex flex-wrap gap-2">
          {PAGES.map((page) => (
            <button
              key={page.href}
              type="button"
              aria-busy={opening === page.href}
              onClick={() => openPath(page.href)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold ${
                path === page.href ? "bg-ink text-white" : "border border-line bg-white text-muted"
              }`}
            >
              {opening === page.href ? <span className="btn-spinner" aria-hidden="true" /> : null}
              {opening === page.href ? "Opening…" : page.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSection("copy:all");
              setMessage("");
            }}
            className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-bold text-muted"
          >
            All labels
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-busy={opening === `/categories/${item.slug}`}
              onClick={() => openPath(`/categories/${item.slug}`)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-muted"
            >
              {opening === `/categories/${item.slug}` ? <span className="btn-spinner" aria-hidden="true" /> : null}
              {opening === `/categories/${item.slug}` ? "Opening…" : item.name_en}
            </button>
          ))}
        </div>
        <label className="grid max-w-sm gap-1 text-sm font-bold">
          Open a product
          <select
            className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
            value={path.startsWith("/products/") ? path : ""}
            onChange={(event) => {
              if (event.target.value) openPath(event.target.value);
            }}
            aria-busy={Boolean(opening?.startsWith("/products/"))}
          >
            <option value="">Choose a product page</option>
            {products.map((item) => (
              <option key={item.id} value={`/products/${item.slug}`}>
                {item.name_en}
              </option>
            ))}
          </select>
        </label>
        <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-card">
          <iframe
            key={`${path}-${frameKey}`}
            ref={iframeRef}
            title="Site preview"
            src={previewSrc(path)}
            onLoad={() => setOpening(null)}
            className="h-[75vh] w-full bg-ice"
          />
        </div>
        <p className="text-sm text-muted">
          Click a highlighted section to edit it. Use the buttons above to move between pages.
        </p>
      </div>

      <aside className="bg-card shadow-card h-fit rounded-[22px] border border-line p-4">
        <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
        {!copyReady ? (
          <p className="mt-2 text-sm text-peach-ink">
            Site labels need the copy columns. Run supabase/migrations/002_site_copy.sql in Supabase, then reload.
          </p>
        ) : null}
        {!section ? (
          <p className="mt-2 text-sm text-muted">
            Click the store name, banner, a brand, a category, a product, the footer, or any labelled text in the preview.
          </p>
        ) : (
          <form action={onSave} className="mt-3 grid gap-3">
            <input type="hidden" name="section" value={section} />
            {section === "settings:store" ? (
              <Field label="Store name" name="store_name" defaultValue={settings.store_name} />
            ) : null}
            {section === "settings:hero" ? (
              <>
                <Field label="Banner kicker (English)" name="hero_kicker_en" defaultValue={settings.hero_kicker_en} />
                <Field label="Banner kicker (Punjabi)" name="hero_kicker_pa" defaultValue={settings.hero_kicker_pa} />
                <Field label="Banner title (English)" name="hero_title_en" defaultValue={settings.hero_title_en} />
                <Field label="Banner title (Punjabi)" name="hero_title_pa" defaultValue={settings.hero_title_pa} />
                <Field label="Banner text (English)" name="hero_text_en" defaultValue={settings.hero_text_en} area />
                <Field label="Banner text (Punjabi)" name="hero_text_pa" defaultValue={settings.hero_text_pa} area />
              </>
            ) : null}
            {section === "settings:about" ? (
              <>
                <Field label="About (English)" name="about_en" defaultValue={settings.about_en} area />
                <Field label="About (Punjabi)" name="about_pa" defaultValue={settings.about_pa} area />
              </>
            ) : null}
            {section === "settings:contact" ? (
              <>
                <Field label="Address (English)" name="address_en" defaultValue={settings.address_en} />
                <Field label="Address (Punjabi)" name="address_pa" defaultValue={settings.address_pa} />
                <Field label="Phone" name="phone" defaultValue={settings.phone} />
                <Field label="WhatsApp" name="whatsapp" defaultValue={settings.whatsapp} />
                <Field label="Hours (English)" name="hours_en" defaultValue={settings.hours_en} />
                <Field label="Hours (Punjabi)" name="hours_pa" defaultValue={settings.hours_pa} />
                <Field label="Map link" name="map_url" defaultValue={settings.map_url} />
              </>
            ) : null}
            {section.startsWith("copy:")
              ? (COPY_GROUPS[section] ?? []).map((key) => (
                  <div key={key} className="grid gap-2">
                    <Field
                      label={`${COPY_LABELS[key]} (English)`}
                      name={`en.${key}`}
                      defaultValue={copyDefault("en", settings, key)}
                      area={key === "enquirySent" || key === "enquiryError" || key === "noProducts"}
                    />
                    <Field
                      label={`${COPY_LABELS[key]} (Punjabi)`}
                      name={`pa.${key}`}
                      defaultValue={copyDefault("pa", settings, key)}
                      area={key === "enquirySent" || key === "enquiryError" || key === "noProducts"}
                    />
                  </div>
                ))
              : null}
            {category ? (
              <>
                <Field label="Name (English)" name="name_en" defaultValue={category.name_en} />
                <Field label="Name (Punjabi)" name="name_pa" defaultValue={category.name_pa} />
                <Field label="Description (English)" name="description_en" defaultValue={category.description_en} area />
                <Field label="Description (Punjabi)" name="description_pa" defaultValue={category.description_pa} area />
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input name="published" type="checkbox" defaultChecked={category.published} />
                  Published
                </label>
                <a href="/admin/categories" className="pressable text-sm font-extrabold text-teal-deep">
                  Manage category images
                </a>
              </>
            ) : null}
            {product ? (
              <>
                <Field label="Name (English)" name="name_en" defaultValue={product.name_en} />
                <Field label="Name (Punjabi)" name="name_pa" defaultValue={product.name_pa} />
                <Field label="Description (English)" name="description_en" defaultValue={product.description_en} area />
                <Field label="Description (Punjabi)" name="description_pa" defaultValue={product.description_pa} area />
                <Field label="Price (INR, optional)" name="price" defaultValue={product.price} />
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input name="featured" type="checkbox" defaultChecked={product.featured} />
                  Featured
                </label>
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input name="published" type="checkbox" defaultChecked={product.published} />
                  Published
                </label>
                <a href={`/admin/products/${product.id}`} className="pressable text-sm font-extrabold text-teal-deep">
                  Manage product images
                </a>
              </>
            ) : null}
            {brand ? (
              <>
                <Field label="Name (English)" name="name_en" defaultValue={brand.name_en} />
                <Field label="Name (Punjabi)" name="name_pa" defaultValue={brand.name_pa} />
                <Field label="Detail (English)" name="detail_en" defaultValue={brand.detail_en} />
                <Field label="Detail (Punjabi)" name="detail_pa" defaultValue={brand.detail_pa} />
                <label className="grid gap-1 text-sm font-bold">
                  Logo
                  <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
                </label>
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input name="published" type="checkbox" defaultChecked={brand.published} />
                  Published
                </label>
                <a href="/admin/brands" className="pressable text-sm font-extrabold text-teal-deep">
                  Manage all brands
                </a>
              </>
            ) : null}
            {image ? (
              <>
                <Field label="Caption (English)" name="caption_en" defaultValue={image.caption_en} />
                <Field label="Caption (Punjabi)" name="caption_pa" defaultValue={image.caption_pa} />
                <label className="flex items-center gap-2 text-sm font-bold">
                  <input name="published" type="checkbox" defaultChecked={image.published} />
                  Published
                </label>
                <a href="/admin/gallery" className="pressable text-sm font-extrabold text-teal-deep">
                  Manage gallery images
                </a>
              </>
            ) : null}
            <button
              disabled={saving}
              aria-busy={saving}
              className="bg-cta inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold text-white"
            >
              {saving ? <span className="btn-spinner" aria-hidden="true" /> : null}
              {saving ? "Saving…" : "Save"}
            </button>
            {message ? <p className="text-sm font-bold text-teal-deep">{message}</p> : null}
          </form>
        )}
      </aside>
    </div>
  );
}
