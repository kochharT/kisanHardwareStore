import type { Metadata } from "next";
import { PendingLink } from "@/components/PendingLink";
import { ProductCard } from "@/components/ProductCard";
import { mergeCopy } from "@/lib/copy";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hardware products in Badhni Kalan",
  description:
    "Browse agricultural tools, sanitaryware, electrical supplies, and general hardware at Kisan Hardware Store in Badhni Kalan, Moga.",
  path: "/products",
});

export default async function ProductsPage() {
  const lang = await getLang();
  const [settings, categories, products] = await Promise.all([getSettings(), getCategories(), getProducts()]);
  const copy = mergeCopy(lang, settings);

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-extrabold tracking-tight" data-edit="copy:allProducts">{copy.allProducts}</h1>
      <nav className="flex max-w-full gap-2 overflow-x-auto pb-1">
        <PendingLink href="/products" spinner className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 text-sm font-extrabold text-white" data-edit="copy:allProducts">
          {copy.allProducts}
        </PendingLink>
        {categories.map((category) => (
          <PendingLink
            key={category.id}
            href={`/categories/${category.slug}`}
            spinner
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm font-extrabold"
            data-edit={`category:${category.id}`}
          >
            {pick(lang, category.name_en, category.name_pa)}
          </PendingLink>
        ))}
      </nav>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} lang={lang} copy={copy} />
        ))}
      </div>
    </div>
  );
}
