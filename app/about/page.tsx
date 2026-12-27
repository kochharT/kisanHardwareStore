import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { mergeCopy } from "@/lib/copy";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the hardware store in Badhni Kalan",
  description:
    "Kisan Hardware Store is on Main road, Badhni Kalan, Moga. We keep agricultural tools, sanitaryware, electrical supplies, and general hardware.",
  path: "/about",
});

export default async function AboutPage() {
  const lang = await getLang();
  const settings = await getSettings();
  const copy = mergeCopy(lang, settings);

  return (
    <article className="bg-card shadow-card grid gap-4 rounded-[22px] border border-line p-5 sm:p-6" data-edit="settings:about">
      <h1 className="text-3xl font-extrabold tracking-tight" data-edit="copy:about">{copy.about}</h1>
      <p className="max-w-[65ch] text-muted">{pick(lang, settings.about_en, settings.about_pa)}</p>
      <p className="text-sm font-bold text-ink">{pick(lang, settings.address_en, settings.address_pa)}</p>
      <p className="text-sm text-muted">{pick(lang, settings.hours_en, settings.hours_pa)}</p>
    </article>
  );
}
