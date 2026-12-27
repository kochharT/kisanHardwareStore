import type { Metadata } from "next";
import { ContactButtons } from "@/components/ContactButtons";
import { getSettings } from "@/lib/data";
import { mergeCopy } from "@/lib/copy";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Kisan Hardware Store, Badhni Kalan",
  description:
    "Visit Kisan Hardware Store on Main road, Badhni Kalan, Moga, or call +91 98553 55505. Open 8:00 AM to 7:00 PM, all 7 days.",
  path: "/contact",
});

export default async function ContactPage() {
  const lang = await getLang();
  const settings = await getSettings();
  const copy = mergeCopy(lang, settings);
  const mapUrl = settings.map_url.startsWith("https://") ? settings.map_url : "";

  return (
    <div className="grid gap-4">
      <section className="bg-hero min-w-0 rounded-[28px] border border-white/70 p-5 shadow-card md:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl" data-edit="copy:contact">
          {copy.contact}
        </h1>
        <p className="mt-2 max-w-[42ch] text-muted" data-edit="copy:contact">
          {copy.contactLead}
        </p>
        <div className="mt-5">
          <ContactButtons copy={copy} phone={settings.phone} whatsapp={settings.whatsapp} />
        </div>
      </section>

      <section className="bg-card shadow-card grid gap-4 rounded-[22px] border border-line p-6" data-edit="settings:contact">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted" data-edit="copy:contact">
            {copy.address}
          </p>
          {mapUrl ? (
            <a
              href={mapUrl}
              className="pressable font-medium text-ink underline decoration-line underline-offset-2"
              rel="noreferrer"
              target="_blank"
            >
              {pick(lang, settings.address_en, settings.address_pa)}
            </a>
          ) : (
            <p>{pick(lang, settings.address_en, settings.address_pa)}</p>
          )}
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-muted" data-edit="copy:contact">
            {copy.hours}
          </p>
          <p>{pick(lang, settings.hours_en, settings.hours_pa)}</p>
        </div>
        {mapUrl ? (
          <a
            href={mapUrl}
            className="pressable inline-flex min-h-11 w-fit items-center rounded-full border border-line bg-white px-5 text-sm font-extrabold"
            rel="noreferrer"
            target="_blank"
          >
            <span data-edit="copy:openMap">{copy.openMap}</span>
          </a>
        ) : null}
      </section>
    </div>
  );
}
