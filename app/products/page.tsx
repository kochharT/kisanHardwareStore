import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/data";
import { pick, t } from "@/lib/i18n";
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
  const copy = t(lang);
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-extrabold tracking-tight">{copy.allProducts}</h1>
      <nav className="flex max-w-full gap-2 overflow-x-auto pb-1">
        <Link href="/products" className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-ink px-3.5 text-sm font-extrabold text-white">
          {copy.allProducts}
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-line bg-white px-3.5 text-sm font-extrabold"
          >
            {pick(lang, category.name_en, category.name_pa)}
          </Link>
        ))}
      </nav>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} lang={lang} />
        ))}
      </div>
    </div>
  );
}
