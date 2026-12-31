import type { Metadata, Viewport } from "next";
import {
  Anek_Devanagari,
  Anek_Gujarati,
  Red_Hat_Display,
  Red_Hat_Text,
} from "next/font/google";
import { RegisterPwa } from "@/components/RegisterPwa";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-red-hat-display",
  display: "swap",
});

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-red-hat-text",
  display: "swap",
});

const anekDeva = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-anek-deva",
  display: "swap",
});

const anekGuj = Anek_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-anek-guj",
  display: "swap",
});

const title = "Zunova | Light protein and hydration for smaller meals";
const description =
  "Light protein drinks, an electrolyte stick and a ginger lozenge, being made for Indian homes where meals are smaller. Join the free launch list.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Zunova",
      legalName: "Girama Lifescience Pvt. Ltd.",
      url: "https://zunovacare.com",
      logo: "https://zunovacare.com/brand/wordmark.png",
      email: "info@zunovacare.com",
      sameAs: ["https://www.instagram.com/zunova.health/"],
    },
    {
      "@type": "WebSite",
      name: "Zunova",
      url: "https://zunovacare.com",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://zunovacare.com"),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Zunova",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Good nutrition, even on small meals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#00423F",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${redHatDisplay.variable} ${redHatText.variable} ${anekDeva.variable} ${anekGuj.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
