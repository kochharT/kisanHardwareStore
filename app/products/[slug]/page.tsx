import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PendingLink } from "@/components/PendingLink";
import { JsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { getProductBySlug, getSettings } from "@/lib/data";
import { mergeCopy } from "@/lib/copy";
import { formatPrice, pick } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product", robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${product.name_en} in Badhni Kalan`,
    description: `${product.description_en} Available at Kisan Hardware Store, Main road, Badhni Kalan, Moga.`,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lang = await getLang();
  const [product, settings] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!product) notFound();
  const copy = mergeCopy(lang, settings);

  const name = pick(lang, product.name_en, product.name_pa);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <JsonLd data={productJsonLd(product, settings)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name_en, path: `/products/${product.slug}` },
        ])}
      />
      <div className="grid gap-3">
        <PendingLink href="/products" spinner className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-deep" data-edit="copy:backToProducts">
          {copy.backToProducts}
        </PendingLink>
        <div className="grid gap-3">
          {(product.images.length ? product.images : [{ id: "empty", path: "", alt_en: name, alt_pa: name }]).map(
            (image) => (
              <div
                key={image.id}
                className="flex h-80 items-center justify-center overflow-hidden rounded-[22px] border border-line bg-white p-3"
              >
                <SiteImage
                  path={image.path}
                  alt={pick(lang, image.alt_en || name, image.alt_pa || name)}
                  className="h-full w-full object-contain"
                />
              </div>
            ),
          )}
        </div>
      </div>
      <div className="bg-card shadow-card grid gap-4 rounded-[22px] border border-line p-5" data-edit={`product:${product.id}`}>
        <h1 className="text-3xl font-extrabold tracking-tight">{name}</h1>
        <p className="text-muted">{pick(lang, product.description_en, product.description_pa)}</p>
        <p className="text-xl font-extrabold text-teal-deep" data-edit={product.price == null ? "copy:askPrice" : undefined}>{formatPrice(lang, product.price, copy.askPrice)}</p>
        <EnquiryForm
          copy={copy}
          locale={lang}
          whatsapp={settings.whatsapp}
          productId={product.id}
          productName={name}
        />
      </div>
    </div>
  );
}
