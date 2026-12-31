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

export const metadata: Metadata = {
  title: "Zunova waitlist",
  description:
    "Protein drinks, a hydration stick and a ginger lozenge for Indian homes where meals have become smaller, including people on GLP-1 medicines. Join the waitlist.",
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
        {children}
        <RegisterPwa />
      </body>
    </html>
  );
}
