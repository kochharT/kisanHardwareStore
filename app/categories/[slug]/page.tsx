import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getCategoryBySlug, getProducts } from "@/lib/data";
import { pick, t } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { breadcrumbJsonLd, categoryDescription, pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "Category", robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${category.name_en} supplies in Badhni Kalan`,
    description: categoryDescription(category),
    path: `/categories/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lang = await getLang();
  const copy = t(lang);
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categoryId: category.id }),
  ]);

  return (
    <div className="grid gap-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: category.name_en, path: `/categories/${category.slug}` },
        ])}
      />
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          {pick(lang, category.name_en, category.name_pa)}
        </h1>
        <p className="mt-1 text-muted">
          {pick(lang, category.description_en, category.description_pa)}
        </p>
      </div>
      <nav className="flex max-w-full gap-2 overflow-x-auto pb-1">
        <Link href="/products" className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-line bg-white px-3.5 text-sm font-extrabold">
          {copy.allProducts}
        </Link>
        {categories.map((item) => (
          <Link
            key={item.id}
            href={`/categories/${item.slug}`}
            className={`inline-flex min-h-10 shrink-0 items-center rounded-full px-3.5 text-sm font-extrabold ${
              item.id === category.id ? "bg-ink text-white" : "border border-line bg-white"
            }`}
          >
            {pick(lang, item.name_en, item.name_pa)}
          </Link>
        ))}
      </nav>
      {products.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} lang={lang} />
          ))}
        </div>
      ) : (
        <p className="text-muted">{copy.noProducts}</p>
      )}
    </div>
  );
}
