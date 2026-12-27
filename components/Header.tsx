import { setLanguage } from "@/app/actions";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { MobileMenu } from "@/components/MobileMenu";
import { PendingLink } from "@/components/PendingLink";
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
  const punjabi = lang === "pa";

  return (
    <header className="header-blur sticky top-0 z-20 border-b border-line">
      <div className="relative mx-auto flex min-h-[64px] w-full max-w-[1100px] items-center gap-2 px-3.5 py-2 lg:min-h-[100px] lg:flex-wrap lg:gap-x-4 lg:px-4 lg:py-2.5">
        <PendingLink href="/" aria-label={settings.store_name} className="flex shrink-0 items-center lg:mr-auto" data-edit="settings:store">
          <Logo name={settings.store_name} />
        </PendingLink>

        <div className="ml-auto flex items-center gap-1.5 lg:hidden">
          <form action={setLanguage} className="flex rounded-full border border-line bg-white p-0.5 text-xs font-extrabold" data-edit="copy:language">
            <LanguageSwitch lang={lang} english={copy.english} punjabi={copy.punjabi} compact />
          </form>
          <a
            href={`tel:${digitsOnly(settings.phone)}`}
            aria-label={copy.call}
            className="pressable bg-cta shadow-cta inline-flex size-11 items-center justify-center rounded-full text-white"
            data-edit="copy:call"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6.5 3.8h2.2l1.2 3.1-1.5 1.1a12.4 12.4 0 0 0 5.6 5.6l1.1-1.5 3.1 1.2v2.2c0 .7-.6 1.3-1.3 1.3C9.8 17 4 11.2 4 5.1c0-.7.6-1.3 1.3-1.3Z" strokeLinejoin="round" />
            </svg>
          </a>
          <MobileMenu
            links={links}
            menuLabel={punjabi ? "ਮੀਨੂ" : "Menu"}
            closeLabel={punjabi ? "ਬੰਦ ਕਰੋ" : "Close menu"}
          />
        </div>

        <div className="ml-auto hidden flex-wrap items-center justify-end gap-x-3 gap-y-2 lg:flex">
          <nav className="flex flex-wrap items-center gap-3 text-sm font-bold text-muted" data-edit="copy:nav">
            {links.map((link) => (
              <PendingLink
                key={link.href}
                href={link.href}
                spinner
                className="inline-flex items-center gap-1.5 hover:text-teal-deep"
              >
                {link.label}
              </PendingLink>
            ))}
          </nav>
          <form action={setLanguage} className="flex rounded-full border border-line bg-white p-1 text-xs font-extrabold" data-edit="copy:language">
            <LanguageSwitch lang={lang} english={copy.english} punjabi={copy.punjabi} />
          </form>
          <a
            href={`tel:${digitsOnly(settings.phone)}`}
            className="pressable bg-cta shadow-cta inline-flex min-h-11 items-center rounded-full px-4 text-sm font-extrabold text-white"
            data-edit="copy:call"
          >
            {copy.call}
          </a>
        </div>
      </div>
    </header>
  );
}
