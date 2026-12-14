import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getSettings } from "@/lib/data";
import { digitsOnly, pick, t } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Kisan Hardware Store, Badhni Kalan",
  description:
    "Visit Kisan Hardware Store on Main road, Badhni Kalan, Moga, or call +91 98553 55505. Open 9:00 AM to 7:00 PM, all 7 days.",
  path: "/contact",
});

export default async function ContactPage() {
  const lang = await getLang();
  const copy = t(lang);
  const settings = await getSettings();
  const mapUrl = settings.map_url.startsWith("https://") ? settings.map_url : "";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="bg-card shadow-card grid gap-3 rounded-[22px] border border-line p-6">
        <h1 className="text-3xl font-extrabold tracking-tight">{copy.contact}</h1>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{copy.address}</p>
          <p>{pick(lang, settings.address_en, settings.address_pa)}</p>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{copy.hours}</p>
          <p>{pick(lang, settings.hours_en, settings.hours_pa)}</p>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted">{copy.phone}</p>
          <a className="font-bold text-teal-deep" href={`tel:${digitsOnly(settings.phone)}`}>
            {settings.phone}
          </a>
        </div>
        {mapUrl ? (
          <a href={mapUrl} className="font-bold text-teal-deep underline underline-offset-2" rel="noreferrer" target="_blank">
            {copy.openMap}
          </a>
        ) : null}
      </section>
      <section className="bg-card shadow-card rounded-[22px] border border-line p-6">
        <h2 className="mb-4 text-2xl font-extrabold">{copy.enquire}</h2>
        <EnquiryForm copy={copy} locale={lang} whatsapp={settings.whatsapp} />
      </section>
    </div>
  );
}
