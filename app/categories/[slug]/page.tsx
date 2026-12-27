import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PendingLink } from "@/components/PendingLink";
import { ProductCard } from "@/components/ProductCard";
import { mergeCopy } from "@/lib/copy";
import { getCategories, getCategoryBySlug, getProducts, getSettings } from "@/lib/data";
import { pick } from "@/lib/i18n";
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
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [settings, categories, products] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ categoryId: category.id }),
  ]);
  const copy = mergeCopy(lang, settings);

  return (
    <div className="grid gap-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: category.name_en, path: `/categories/${category.slug}` },
        ])}
      />
      <div data-edit={`category:${category.id}`}>
        <h1 className="text-3xl font-extrabold tracking-tight">
          {pick(lang, category.name_en, category.name_pa)}
        </h1>
        <p className="mt-1 text-muted">
          {pick(lang, category.description_en, category.description_pa)}
        </p>
      </div>
      <nav className="flex max-w-full gap-2 overflow-x-auto pb-1">
        <PendingLink href="/products" spinner className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-3.5 text-sm font-extrabold" data-edit="copy:allProducts">
          {copy.allProducts}
        </PendingLink>
        {categories.map((item) => (
          <PendingLink
            key={item.id}
            href={`/categories/${item.slug}`}
            spinner
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-extrabold ${
              item.id === category.id ? "bg-ink text-white" : "border border-line bg-white"
            }`}
            data-edit={`category:${item.id}`}
          >
            {pick(lang, item.name_en, item.name_pa)}
          </PendingLink>
        ))}
      </nav>
      {products.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} lang={lang} copy={copy} />
          ))}
        </div>
      ) : (
        <p className="text-muted" data-edit="copy:noProducts">{copy.noProducts}</p>
      )}
    </div>
  );
}
