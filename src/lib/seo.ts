import type { Metadata, Viewport } from "next";
import { FAQ_KEYS, FAQ_SCHEMA_SKIP, LANGS, TEXT, type Lang } from "@/lib/copy";

export const SITE_URL = "https://zunovacare.com";
const EMAIL = "info@zunovacare.com";
const INSTAGRAM_URL = "https://www.instagram.com/zunova.health/";
const OG_IMAGE = { url: "/og.png", width: 1200, height: 630 };
const OG_ALT = "Zunova: Good nutrition, even on small meals";

export const HREFLANG: Record<Lang, string> = { en: "en-IN", hi: "hi-IN", gu: "gu-IN" };
const OG_LOCALE: Record<Lang, string> = { en: "en_IN", hi: "hi_IN", gu: "gu_IN" };

export function pagePath(lang: Lang) {
  return LANGS.find((item) => item.id === lang)?.path ?? "/";
}

export function pageUrl(lang: Lang) {
  const path = pagePath(lang);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

// hreflang links: every language page points to all three, plus x-default.
function languageAlternates(toUrl: (lang: Lang) => string) {
  const entries = LANGS.map((item) => [HREFLANG[item.id], toUrl(item.id)]);
  return { ...Object.fromEntries(entries), "x-default": toUrl("en") } as Record<string, string>;
}

export const sitemapAlternates = () => languageAlternates(pageUrl);

// Shared by the three root layouts.
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Zunova",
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
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: pagePath(lang),
      languages: languageAlternates(pagePath),
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: pagePath(lang),
      siteName: "Zunova",
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((item) => item.id !== lang).map((item) => OG_LOCALE[item.id]),
      type: "website",
      images: [{ ...OG_IMAGE, type: "image/png", alt: OG_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.metaDescription,
      images: [{ url: OG_IMAGE.url, alt: OG_ALT }],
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
        legalName: "Girama Lifescience Pvt. Ltd.",
        url: SITE_URL,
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
        inLanguage: LANGS.map((item) => HREFLANG[item.id]),
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name: t.metaTitle,
        description: t.metaDescription,
        inLanguage: HREFLANG[lang],
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${OG_IMAGE.url}`,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageId.replace("#webpage", "")}#faq`,
        url,
        inLanguage: HREFLANG[lang],
        isPartOf: { "@id": pageId },
        mainEntity: faq,
      },
    ],
  };
}
