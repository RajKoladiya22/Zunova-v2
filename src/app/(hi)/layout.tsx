import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RegisterPwa } from "@/components/RegisterPwa";
import { anekDevanagari } from "@/fonts/anek-devanagari";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import { baseMetadata, siteViewport } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = siteViewport;

// Root layout for the Hindi page at /hi.
export default function HindiLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="hi-IN"
      className={`${redHatDisplay.variable} ${redHatText.variable} ${anekDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
