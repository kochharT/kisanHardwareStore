import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getSettings } from "@/lib/data";
import { mergeCopy } from "@/lib/copy";
import { digitsOnly, pick } from "@/lib/i18n";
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
  const settings = await getSettings();
  const copy = mergeCopy(lang, settings);
  const mapUrl = settings.map_url.startsWith("https://") ? settings.map_url : "";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="bg-card shadow-card grid gap-3 rounded-[22px] border border-line p-6" data-edit="settings:contact">
        <h1 className="text-3xl font-extrabold tracking-tight" data-edit="copy:contact">{copy.contact}</h1>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted" data-edit="copy:contact">{copy.address}</p>
          {mapUrl ? (
            <a href={mapUrl} className="pressable font-medium text-ink underline decoration-line underline-offset-2" rel="noreferrer" target="_blank">
              {pick(lang, settings.address_en, settings.address_pa)}
            </a>
          ) : (
            <p>{pick(lang, settings.address_en, settings.address_pa)}</p>
          )}
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted" data-edit="copy:contact">{copy.hours}</p>
          <p>{pick(lang, settings.hours_en, settings.hours_pa)}</p>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted" data-edit="copy:contact">{copy.phone}</p>
          <a className="pressable font-bold text-teal-deep" href={`tel:${digitsOnly(settings.phone)}`}>
            {settings.phone}
          </a>
        </div>
        {mapUrl ? (
          <a href={mapUrl} className="pressable font-bold text-teal-deep underline underline-offset-2" rel="noreferrer" target="_blank">
            <span data-edit="copy:openMap">{copy.openMap}</span>
          </a>
        ) : null}
      </section>
      <section className="bg-card shadow-card rounded-[22px] border border-line p-6">
        <h2 className="mb-4 text-2xl font-extrabold" data-edit="copy:enquire">{copy.enquire}</h2>
        <EnquiryForm copy={copy} locale={lang} whatsapp={settings.whatsapp} />
      </section>
    </div>
  );
}
