import type { Metadata, Viewport } from "next";
import { TEXT } from "@/lib/copy";
import { FAQ_KEYS, FAQ_SCHEMA_SKIP } from "@/lib/faq";
import { LANGS, langInfo, type Lang } from "@/lib/langs";

export const SITE_URL = "https://zunovacare.com";
const EMAIL = "info@zunovacare.com";
const INSTAGRAM_URL = "https://www.instagram.com/zunova.health/";

export function pagePath(lang: Lang) {
  return langInfo(lang).path;
}

export function pageUrl(lang: Lang) {
  const path = pagePath(lang);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

// hreflang links: every language page points to every language, plus x-default (English).
function languageAlternates(toUrl: (lang: Lang) => string) {
  const entries = LANGS.map((item) => [item.tag, toUrl(item.id)]);
  return { ...Object.fromEntries(entries), "x-default": toUrl("en") } as Record<string, string>;
}

export const sitemapAlternates = () => languageAlternates(pageUrl);

// Image shown when a page is shared on WhatsApp, Facebook or X, with that page's headline.
// The files in public/og/ are made by scripts/og-images.mjs: run it again when a headline
// changes. English uses public/og.png, which that script does not touch.
function ogImage(lang: Lang) {
  return {
    url: lang === "en" ? "/og.png" : `/og/${lang}.png`,
    width: 1200,
    height: 630,
    alt: `Zunova: ${TEXT[lang].h1}`,
  };
}

// Shared by the English and the other-language root layouts.
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Zunova",
  appleWebApp: {
    capable: true,
    title: "Zunova",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#00423F",
};

export function pageMetadata(lang: Lang): Metadata {
  const t = TEXT[lang];
  const image = ogImage(lang);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    // Only real pages say "index": 404 pages keep Next.js's own noindex.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: pagePath(lang),
      languages: languageAlternates(pagePath),
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: pagePath(lang),
      siteName: "Zunova",
      locale: langInfo(lang).ogLocale,
      alternateLocale: LANGS.filter((item) => item.id !== lang).map((item) => item.ogLocale),
      type: "website",
      images: [{ ...image, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.metaDescription,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

// Structured data for one language page. It only states what the page itself says:
// no products, prices, reviews, address or phone number.
export function pageJsonLd(lang: Lang) {
  const t = TEXT[lang];
  const url = pageUrl(lang);
  const pageId = `${pagePath(lang) === "/" ? `${SITE_URL}/` : url}#webpage`;
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const image = ogImage(lang);

  const faq = FAQ_KEYS.filter(([question]) => !FAQ_SCHEMA_SKIP.includes(question)).map(
    ([question, answer]) => ({
      "@type": "Question",
      name: t[question],
      acceptedAnswer: { "@type": "Answer", text: t[answer] },
    }),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Zunova",
        parentOrganization: { "@type": "Organization", name: "Girama Lifescience Pvt. Ltd." },
        url: `${SITE_URL}/`,
        description: t.aWhat,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/wordmark.png`,
          width: 4708,
          height: 857,
        },
        email: EMAIL,
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: EMAIL },
        areaServed: { "@type": "Country", name: "India" },
        sameAs: [INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE_URL,
        name: "Zunova",
        inLanguage: LANGS.map((item) => item.tag),
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name: t.metaTitle,
        description: t.metaDescription,
        inLanguage: langInfo(lang).tag,
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${image.url}`,
          width: image.width,
          height: image.height,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageId.replace("#webpage", "")}#faq`,
        url,
        inLanguage: langInfo(lang).tag,
        isPartOf: { "@id": pageId },
        mainEntity: faq,
      },
    ],
  };
}
