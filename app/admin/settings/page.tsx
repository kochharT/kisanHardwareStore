import { saveCopy, saveSettings } from "@/app/admin/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { Area, Field } from "@/components/admin/Fields";
import { COPY_LABELS, EDITABLE_COPY_KEYS, mergeCopy } from "@/lib/copy";
import { getSettings, siteCopyColumnsReady } from "@/lib/data";

export default async function AdminSettingsPage() {
  const [settings, copyReady] = await Promise.all([getSettings(), siteCopyColumnsReady()]);
  const english = mergeCopy("en", settings);
  const punjabi = mergeCopy("pa", settings);

  return (
    <div className="grid gap-5">
    <form action={saveSettings} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
      <Field label="Store name" name="store_name" defaultValue={settings.store_name} required />
      <Field label="Address (English)" name="address_en" defaultValue={settings.address_en} />
      <Field label="Address (Punjabi)" name="address_pa" defaultValue={settings.address_pa} />
      <Field label="Phone" name="phone" defaultValue={settings.phone} />
      <Field label="WhatsApp" name="whatsapp" defaultValue={settings.whatsapp} />
      <Field label="Hours (English)" name="hours_en" defaultValue={settings.hours_en} />
      <Field label="Hours (Punjabi)" name="hours_pa" defaultValue={settings.hours_pa} />
      <Field label="Map link" name="map_url" defaultValue={settings.map_url} />
      <Field label="Hero kicker (English)" name="hero_kicker_en" defaultValue={settings.hero_kicker_en} />
      <Field label="Hero kicker (Punjabi)" name="hero_kicker_pa" defaultValue={settings.hero_kicker_pa} />
      <Field label="Hero title (English)" name="hero_title_en" defaultValue={settings.hero_title_en} />
      <Field label="Hero title (Punjabi)" name="hero_title_pa" defaultValue={settings.hero_title_pa} />
      <Area label="Hero text (English)" name="hero_text_en" defaultValue={settings.hero_text_en} />
      <Area label="Hero text (Punjabi)" name="hero_text_pa" defaultValue={settings.hero_text_pa} />
      <Area label="About (English)" name="about_en" defaultValue={settings.about_en} />
      <Area label="About (Punjabi)" name="about_pa" defaultValue={settings.about_pa} />
      <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
        Save settings
      </SubmitButton>
    </form>
    <form action={saveCopy} className="grid gap-3 rounded-[18px] border border-line bg-white p-4">
      <h2 className="text-xl font-extrabold">Site labels</h2>
      <p className="text-sm text-muted">
        These are the buttons, headings, and form labels on the public site. You can also edit them from Preview.
      </p>
      {!copyReady ? (
        <p className="text-sm text-peach-ink">
          Run supabase/migrations/002_site_copy.sql in the Supabase SQL editor before saving labels.
        </p>
      ) : null}
      {EDITABLE_COPY_KEYS.map((key) => (
        <div key={key} className="grid gap-2 sm:grid-cols-2">
          <Field label={`${COPY_LABELS[key]} (English)`} name={`en.${key}`} defaultValue={english[key]} />
          <Field label={`${COPY_LABELS[key]} (Punjabi)`} name={`pa.${key}`} defaultValue={punjabi[key]} />
        </div>
      ))}
      <SubmitButton pendingLabel="Saving…" className="bg-cta min-h-11 w-fit rounded-full px-5 text-sm font-extrabold text-white">
        Save labels
      </SubmitButton>
    </form>
    </div>
  );
}
