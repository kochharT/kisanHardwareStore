import { mergeCopy } from "@/lib/copy";
import { pick } from "@/lib/i18n";
import type { Lang, SiteSettings } from "@/lib/types";

export function Footer({ settings, lang }: { settings: SiteSettings; lang: Lang }) {
  const copy = mergeCopy(lang, settings);
  return (
    <footer className="mt-10 border-t border-line">
      <div className="mx-auto grid w-full max-w-[1100px] gap-3 px-3.5 py-8 text-sm text-muted sm:grid-cols-3 sm:px-4">
        <div data-edit="settings:contact">
          <p className="text-base font-extrabold tracking-tight text-ink">{settings.store_name}</p>
          <p>{pick(lang, settings.address_en, settings.address_pa)}</p>
        </div>
        <div data-edit="settings:contact">
          <p className="font-extrabold text-ink">{copy.hours}</p>
          <p>{pick(lang, settings.hours_en, settings.hours_pa)}</p>
        </div>
        <div data-edit="settings:contact">
          <p className="font-extrabold text-ink">{copy.phone}</p>
          <p>{settings.phone}</p>
        </div>
      </div>
    </footer>
  );
}
