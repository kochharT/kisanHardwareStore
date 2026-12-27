import { PendingLink } from "@/components/PendingLink";
import { SiteImage } from "@/components/SiteImage";
import type { Copy } from "@/lib/i18n";
import { formatPrice, pick } from "@/lib/i18n";
import type { Lang, Product } from "@/lib/types";

export function ProductCard({ product, lang, copy }: { product: Product; lang: Lang; copy: Copy }) {
  const image = product.images[0];
  const name = pick(lang, product.name_en, product.name_pa);

  return (
    <article className="bg-card shadow-card overflow-hidden rounded-[22px] border border-line" data-edit={`product:${product.id}`}>
      <PendingLink href={`/products/${product.slug}`} className="block">
        <div className="flex h-48 items-center justify-center overflow-hidden bg-white p-3">
          <SiteImage
            path={image?.path}
            alt={pick(lang, image?.alt_en || name, image?.alt_pa || name)}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="grid gap-1.5 p-4">
          <h3 className="text-lg font-extrabold tracking-tight">{name}</h3>
          <p className="line-clamp-2 text-sm text-muted">
            {pick(lang, product.description_en, product.description_pa)}
          </p>
          <p className="font-extrabold text-teal-deep" data-edit={product.price == null ? "copy:askPrice" : undefined}>{formatPrice(lang, product.price, copy.askPrice)}</p>
          <span className="text-sm font-extrabold text-teal-deep" data-edit="copy:viewProduct">{copy.viewProduct}</span>
        </div>
      </PendingLink>
    </article>
  );
}
