import type { Metadata } from "next";
import { BrandStrip } from "@/components/BrandStrip";
import { PendingLink } from "@/components/PendingLink";
import { ProductCard } from "@/components/ProductCard";
import { getBrands, getCategories, getProducts, getSettings } from "@/lib/data";
import { mergeCopy } from "@/lib/copy";
import { digitsOnly, pick } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { STORE_DESCRIPTION, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Kisan Hardware Store | Hardware shop in Badhni Kalan, Moga",
    description: STORE_DESCRIPTION,
    path: "/",
  }),
  title: {
    absolute: "Kisan Hardware Store | Hardware shop in Badhni Kalan, Moga",
  },
};

export default async function HomePage() {
  const lang = await getLang();
  const [settings, categories, featured, brands] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ featured: true }),
    getBrands(),
  ]);
  const copy = mergeCopy(lang, settings);

  return (
    <div className="grid gap-8">
      <section className="bg-hero min-w-0 rounded-[28px] border border-white/70 p-5 shadow-card md:p-9" data-edit="settings:hero">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-teal-deep">
          {pick(lang, settings.hero_kicker_en, settings.hero_kicker_pa)}
        </p>
        <h1 className="max-w-[16ch] text-[clamp(32px,7vw,52px)] font-extrabold leading-[0.98] tracking-tight">
          {pick(lang, settings.hero_title_en, settings.hero_title_pa)}
        </h1>
        <p className="mt-3 max-w-[42ch] text-muted">
          {pick(lang, settings.hero_text_en, settings.hero_text_pa)}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <PendingLink
            href="/products"
            spinner
            className="bg-cta shadow-cta inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-extrabold text-white"
            data-edit="copy:browse"
          >
            {copy.browse}
          </PendingLink>
          <a
            href={`tel:${digitsOnly(settings.phone)}`}
            className="pressable inline-flex min-h-12 items-center rounded-full border border-line bg-white px-5 text-sm font-extrabold"
            data-edit="copy:call"
          >
            {copy.call}
          </a>
          <a
            href={`https://wa.me/${digitsOnly(settings.whatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex min-h-12 items-center rounded-full border border-line bg-white px-5 text-sm font-extrabold"
            data-edit="copy:whatsapp"
          >
            {copy.whatsapp}
          </a>
        </div>
      </section>

      <BrandStrip heading={copy.brands} brands={brands} lang={lang} />

      {featured.length ? (
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight" data-edit="copy:featured">{copy.featured}</h2>
            <PendingLink
              href="/products"
              spinner
              className="bg-cta shadow-cta inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-extrabold text-white"
              data-edit="copy:allProducts"
            >
              {copy.allProducts}
            </PendingLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} lang={lang} copy={copy} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-3 text-xl font-extrabold tracking-tight" data-edit="copy:categories">{copy.categories}</h2>
        <nav className="flex flex-wrap gap-2" aria-label={copy.categories}>
          {categories.map((category) => (
            <PendingLink
              key={category.id}
              href={`/categories/${category.slug}`}
              spinner
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm font-extrabold"
              data-edit={`category:${category.id}`}
            >
              {pick(lang, category.name_en, category.name_pa)}
            </PendingLink>
          ))}
        </nav>
      </section>
    </div>
  );
}
