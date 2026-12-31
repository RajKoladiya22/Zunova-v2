import type { Metadata, Viewport } from "next";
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

// Root layout for /hi, /gu, /mr, /pa, /ml, /ta and /te. An address like /xyz also lands
// here: the layout then renders a plain English shell and the page shows the 404 inside it
// (a layout that throws notFound() itself would leave Next.js's unbranded 404).
export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const known = isPathLang(lang);

  return (
    <html
      lang={known ? langInfo(lang).tag : "en-IN"}
      className={`${redHatDisplay.variable} ${redHatText.variable} ${known ? INDIC_FONT[lang].variable : ""} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
