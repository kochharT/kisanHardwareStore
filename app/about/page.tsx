import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { pick, t } from "@/lib/i18n";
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
  const copy = t(lang);
  const settings = await getSettings();

  return (
    <article className="bg-card shadow-card grid gap-4 rounded-[22px] border border-line p-5 sm:p-6">
      <h1 className="text-3xl font-extrabold tracking-tight">{copy.about}</h1>
      <p className="max-w-[65ch] text-muted">{pick(lang, settings.about_en, settings.about_pa)}</p>
      <p className="text-sm font-bold text-ink">{pick(lang, settings.address_en, settings.address_pa)}</p>
      <p className="text-sm text-muted">{pick(lang, settings.hours_en, settings.hours_pa)}</p>
    </article>
  );
}
