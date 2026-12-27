import { SiteImage } from "@/components/SiteImage";
import { pick } from "@/lib/i18n";
import type { Brand, Lang } from "@/lib/types";

const LOOP = [0, 1, 2, 3] as const;

export function BrandStrip({
  heading,
  brands,
  lang,
}: {
  heading: string;
  brands: Brand[];
  lang: Lang;
}) {
  if (!brands.length) return null;

  return (
    <section className="min-w-0">
      <h2 className="mb-3 text-2xl font-extrabold tracking-tight" data-edit="copy:brands">
        {heading}
      </h2>
      <div className="brand-marquee bg-card shadow-card overflow-hidden rounded-[22px] border border-line py-4">
        <ul className="brand-marquee-track">
          {LOOP.map((copy) =>
            brands.map((brand) => {
              const name = pick(lang, brand.name_en, brand.name_pa);
              const detail = pick(lang, brand.detail_en, brand.detail_pa);
              return (
                <li
                  key={`${copy}-${brand.id}`}
                  className="flex w-[168px] shrink-0 flex-col items-center justify-center gap-2 px-3 text-center"
                  aria-hidden={copy > 0 ? true : undefined}
                  data-edit={copy === 0 ? `brand:${brand.id}` : undefined}
                >
                  {brand.logo_path ? (
                    <SiteImage
                      path={brand.logo_path}
                      alt={copy === 0 ? `${name} logo` : ""}
                      className="h-14 w-full object-contain"
                    />
                  ) : (
                    <p className="flex h-14 items-center text-xl font-extrabold tracking-tight text-teal-deep">
                      {name}
                    </p>
                  )}
                  <div>
                    {brand.logo_path ? <p className="text-sm font-extrabold">{name}</p> : null}
                    {detail ? <p className="text-xs font-bold text-muted">{detail}</p> : null}
                  </div>
                </li>
              );
            }),
          )}
        </ul>
      </div>
    </section>
  );
}
