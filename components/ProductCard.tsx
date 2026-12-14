import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { formatPrice, pick, t } from "@/lib/i18n";
import type { Lang, Product } from "@/lib/types";

export function ProductCard({ product, lang }: { product: Product; lang: Lang }) {
  const copy = t(lang);
  const image = product.images[0];
  const name = pick(lang, product.name_en, product.name_pa);

  return (
    <article className="bg-card shadow-card overflow-hidden rounded-[22px] border border-line">
      <Link href={`/products/${product.slug}`} className="block">
        <SiteImage
          path={image?.path}
          alt={pick(lang, image?.alt_en || name, image?.alt_pa || name)}
          className="h-40 w-full object-cover"
        />
        <div className="grid gap-1.5 p-4">
          <h3 className="text-lg font-extrabold tracking-tight">{name}</h3>
          <p className="line-clamp-2 text-sm text-muted">
            {pick(lang, product.description_en, product.description_pa)}
          </p>
          <p className="font-extrabold text-teal-deep">{formatPrice(lang, product.price)}</p>
          <span className="text-sm font-extrabold text-teal-deep">{copy.enquire}</span>
        </div>
      </Link>
    </article>
  );
}
