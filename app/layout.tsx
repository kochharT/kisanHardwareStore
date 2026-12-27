import type { Metadata } from "next";
import { Manrope, Noto_Sans_Gurmukhi } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { PreviewBridge } from "@/components/PreviewBridge";
import { SiteChrome } from "@/components/SiteChrome";
import { getProfile } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { getLang } from "@/lib/lang";
import { STORE_DESCRIPTION, siteUrl, storeJsonLd } from "@/lib/seo";
import "./globals.css";

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["500", "600", "700", "800"],
});

const gurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  variable: "--font-gurmukhi",
  weight: ["500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const title = `${settings.store_name} | Hardware shop in Badhni Kalan, Moga`;

  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: title,
      template: `%s | ${settings.store_name}`,
    },
    description: STORE_DESCRIPTION,
    applicationName: settings.store_name,
    keywords: [
      "Kisan Hardware Store",
      "hardware store Badhni Kalan",
      "hardware shop Moga",
      "agricultural tools Badhni Kalan",
      "sanitaryware Moga",
      "electrical supplies Badhni Kalan",
      "farm tools Moga",
    ],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.store_name,
      title,
      description: STORE_DESCRIPTION,
      url: "/",
      images: [{ url: "/icon.png", width: 192, height: 192, alt: settings.store_name }],
    },
    twitter: {
      card: "summary",
      title,
      description: STORE_DESCRIPTION,
      images: ["/icon.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [settings, lang, profile] = await Promise.all([getSettings(), getLang(), getProfile()]);
  const canPreview = profile?.role === "admin";

  return (
    <html lang={lang === "pa" ? "pa" : "en"}>
      <body className={`${body.variable} ${gurmukhi.variable} antialiased`}>
        {canPreview ? <PreviewBridge /> : null}
        <JsonLd data={storeJsonLd(settings)} />
        <SiteChrome
          header={<Header settings={settings} lang={lang} />}
          footer={<Footer settings={settings} lang={lang} />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
