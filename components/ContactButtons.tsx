import type { Copy } from "@/lib/i18n";
import { digitsOnly } from "@/lib/i18n";

export function ContactButtons({
  copy,
  phone,
  whatsapp,
  message,
}: {
  copy: Copy;
  phone: string;
  whatsapp: string;
  message?: string;
}) {
  const phoneDigits = digitsOnly(phone);
  const whatsappDigits = digitsOnly(whatsapp);
  const waHref = `https://wa.me/${whatsappDigits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {phoneDigits ? (
        <a
          href={`tel:${phoneDigits}`}
          className="bg-cta shadow-cta inline-flex min-h-16 items-center gap-3 rounded-[22px] px-5 py-3 text-white"
          data-edit="copy:call"
        >
          <PhoneIcon />
          <span className="grid min-w-0">
            <span className="text-sm font-extrabold">{copy.call}</span>
            <span className="truncate text-base font-extrabold">{phone}</span>
          </span>
        </a>
      ) : null}
      {whatsappDigits ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable inline-flex min-h-16 items-center gap-3 rounded-[22px] bg-[#1f9d55] px-5 py-3 text-white shadow-[0_12px_28px_rgba(31,157,85,0.28)]"
          data-edit="copy:whatsapp"
        >
          <WhatsAppIcon />
          <span className="grid min-w-0">
            <span className="text-sm font-extrabold">{copy.whatsapp}</span>
            <span className="truncate text-base font-extrabold">{whatsapp}</span>
          </span>
        </a>
      ) : null}
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 fill-none stroke-current stroke-[1.8]">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.2 3.8h2.3l1.2 3.2-1.6 1.1a12.4 12.4 0 0 0 6.8 6.8l1.1-1.6 3.2 1.2v2.3c0 .9-.7 1.7-1.6 1.8A15.6 15.6 0 0 1 3.4 5.4c.1-.9.9-1.6 1.8-1.6Z"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 fill-current">
      <path d="M12.04 3.2A8.7 8.7 0 0 0 4.4 16.3L3.3 20.7l4.5-1.18A8.7 8.7 0 1 0 12.04 3.2Zm0 15.86a7.14 7.14 0 0 1-3.64-1l-.26-.15-2.67.7.71-2.6-.17-.27a7.16 7.16 0 1 1 6.03 3.32Zm3.92-5.36c-.21-.11-1.27-.63-1.47-.7-.2-.07-.34-.11-.49.11-.14.21-.56.7-.69.84-.13.14-.25.16-.47.05-.21-.11-.9-.33-1.72-1.06-.63-.56-1.06-1.26-1.18-1.47-.13-.21-.01-.33.09-.43.1-.1.21-.25.32-.37.11-.13.14-.21.21-.35.07-.14.04-.27-.02-.37-.05-.11-.49-1.18-.67-1.61-.18-.43-.36-.37-.49-.38h-.42c-.14 0-.37.05-.56.27-.2.21-.74.72-.74 1.76s.76 2.04.86 2.18c.11.14 1.49 2.28 3.62 3.2.51.22.9.35 1.21.45.51.16.97.14 1.34.08.41-.06 1.27-.52 1.45-1.02.18-.5.18-.93.13-1.02-.06-.09-.2-.14-.41-.25Z" />
    </svg>
  );
}
