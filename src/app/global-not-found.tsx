import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import "./globals.css";

// Next.js adds a noindex robots tag to this page itself.
export const metadata: Metadata = {
  title: "Page not found | Zunova",
};

// 404 page for any address that matches no route. Needed because the site has more than
// one root layout (English at /, the other languages at /[lang]), so there is no single
// layout to build a 404 from.
export default function GlobalNotFound() {
  return (
    <html
      lang="en-IN"
      className={`${redHatDisplay.variable} ${redHatText.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <NotFoundContent />
      </body>
    </html>
  );
}
