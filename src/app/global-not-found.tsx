import type { Metadata } from "next";
import Link from "next/link";
import { redHatDisplay, redHatText } from "@/fonts/red-hat";
import "./globals.css";

// Next.js adds a noindex robots tag to this page itself.
export const metadata: Metadata = {
  title: "Page not found | Zunova",
};

// 404 page for any address that does not exist. Needed because the site has
// three root layouts (/, /hi and /gu) and no single layout to build a 404 from.
export default function GlobalNotFound() {
  return (
    <html
      lang="en-IN"
      className={`${redHatDisplay.variable} ${redHatText.variable} h-full antialiased`}
    >
      <body className="flex min-h-full items-center justify-center bg-deep px-5 py-16 font-sans text-white">
        <main className="max-w-md text-center">
          <p className="text-sm font-semibold tracking-wide text-lilac">404</p>
          <h1 className="heading mt-3 text-[clamp(2rem,6vw,2.75rem)]">This page does not exist</h1>
          <p className="mt-4 text-mist">
            The address may be wrong, or the page may have moved. The Zunova launch list is on
            the home page.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-lilac px-7 font-semibold text-plum hover:bg-white"
          >
            Go to the home page
          </Link>
        </main>
      </body>
    </html>
  );
}
