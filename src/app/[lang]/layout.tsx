import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RegisterPwa } from "@/components/RegisterPwa";
import { INDIC_FONT } from "@/fonts/indic";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import { LANGS, isPathLang, langInfo } from "@/lib/langs";
import { baseMetadata, siteViewport } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = siteViewport;

// Every language except English (which is at /) is built ahead of time.
export function generateStaticParams() {
  return LANGS.filter((item) => item.id !== "en").map((item) => ({ lang: item.id }));
}

// Root layout for /hi, /gu, /mr, /pa, /ml, /ta and /te. Any other address that lands
// here gets the site's 404 page.
export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isPathLang(lang)) notFound();

  return (
    <html
      lang={langInfo(lang).tag}
      className={`${redHatDisplay.variable} ${redHatText.variable} ${INDIC_FONT[lang].variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
