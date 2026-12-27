import Link from "next/link";
import { setLanguage } from "@/app/actions";
import { Logo } from "@/components/Logo";
import { mergeCopy } from "@/lib/copy";
import type { Lang, SiteSettings } from "@/lib/types";
import { digitsOnly } from "@/lib/i18n";

export function Header({ settings, lang }: { settings: SiteSettings; lang: Lang }) {
  const copy = mergeCopy(lang, settings);
  const links = [
    { href: "/", label: copy.home },
    { href: "/products", label: copy.products },
    { href: "/about", label: copy.about },
    { href: "/contact", label: copy.contact },
  ];

  return (
    <header className="header-blur sticky top-0 z-20 border-b border-line">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1100px] flex-wrap items-center gap-x-4 gap-y-2 px-3.5 py-2.5 sm:px-4">
        <Link href="/" className="mx-auto shrink-0 sm:mx-0 sm:mr-auto" data-edit="settings:store">
          <Logo name={settings.store_name} />
        </Link>
        <div className="ml-auto flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:w-auto sm:justify-end">
          <nav className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-sm font-bold text-muted sm:gap-3" data-edit="copy:nav">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="inline-flex min-h-10 items-center px-2 hover:text-teal-deep sm:min-h-0 sm:px-0">
                {link.label}
              </Link>
            ))}
          </nav>
          <form action={setLanguage} className="flex rounded-full border border-line bg-white p-1 text-xs font-extrabold" data-edit="copy:language">
            <button
              name="lang"
              value="en"
              className={`rounded-full px-2.5 py-1 ${lang === "en" ? "bg-ink text-white" : "text-muted"}`}
            >
              {copy.english}
            </button>
            <button
              name="lang"
              value="pa"
              className={`rounded-full px-2.5 py-1 ${lang === "pa" ? "bg-ink text-white" : "text-muted"}`}
            >
              {copy.punjabi}
            </button>
          </form>
          <a
            href={`tel:${digitsOnly(settings.phone)}`}
            className="bg-cta shadow-cta inline-flex min-h-11 items-center rounded-full px-4 text-sm font-extrabold text-white"
            data-edit="copy:call"
          >
            {copy.call}
          </a>
        </div>
      </div>
    </header>
  );
}
