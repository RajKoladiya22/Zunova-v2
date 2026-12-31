import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RegisterPwa } from "@/components/RegisterPwa";
import { anekGujarati } from "@/fonts/anek-gujarati";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import { baseMetadata, siteViewport } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = siteViewport;

// Root layout for the Gujarati page at /gu.
export default function GujaratiLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="gu-IN"
      className={`${redHatDisplay.variable} ${redHatText.variable} ${anekGujarati.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
