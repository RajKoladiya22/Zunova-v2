import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RegisterPwa } from "@/components/RegisterPwa";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import { baseMetadata, siteViewport } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = siteViewport;

// Root layout for the English page at /. Loads no Hindi or Gujarati font.
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${redHatDisplay.variable} ${redHatText.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
