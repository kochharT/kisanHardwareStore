"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryResult } from "@/app/actions";
import type { Copy } from "@/lib/i18n";
import { digitsOnly } from "@/lib/i18n";

export function EnquiryForm({
  copy,
  locale,
  whatsapp,
  productId,
  productName,
}: {
  copy: Copy;
  locale: string;
  whatsapp: string;
  productId?: string;
  productName?: string;
}) {
  const [state, action, pending] = useActionState<EnquiryResult | null, FormData>(
    submitEnquiry,
    null,
  );

  const wa = digitsOnly(whatsapp);
  const waHref = `https://wa.me/${wa}${productName ? `?text=${encodeURIComponent(productName)}` : ""}`;

  return (
    <form action={action} className="grid min-w-0 gap-3" data-edit="copy:enquiry">
      <input type="hidden" name="locale" value={locale} />
      {productId ? <input type="hidden" name="product_id" value={productId} /> : null}
      <label className="hidden">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        {copy.yourName}
        <input name="name" required maxLength={80} className="rounded-xl border border-line bg-white px-3 py-2 font-medium" />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        {copy.yourPhone}
        <input name="phone" required maxLength={20} className="rounded-xl border border-line bg-white px-3 py-2 font-medium" />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        {copy.yourEmail}
        <input name="email" type="email" maxLength={120} className="rounded-xl border border-line bg-white px-3 py-2 font-medium" />
      </label>
      <label className="grid gap-1 text-sm font-bold">
        {copy.yourMessage}
        <textarea
          name="message"
          required
          maxLength={2000}
          defaultValue={productName ? `${copy.relatedProduct}: ${productName}` : ""}
          rows={4}
          className="rounded-xl border border-line bg-white px-3 py-2 font-medium"
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="bg-cta shadow-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold text-white"
        >
          {pending ? <span className="btn-spinner" aria-hidden="true" /> : null}
          {pending ? copy.sendingEnquiry : copy.sendEnquiry}
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 text-sm font-extrabold"
        >
          {copy.whatsapp}
        </a>
      </div>
      {state?.ok ? <p className="text-sm font-bold text-teal-deep">{copy.enquirySent}</p> : null}
      {state && !state.ok ? <p className="text-sm font-bold text-peach-ink">{copy.enquiryError}</p> : null}
    </form>
  );
}
