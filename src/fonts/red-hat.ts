import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";

// Latin fonts, used on every page.
export const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-red-hat-display",
  display: "swap",
});

export const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-red-hat-text",
  display: "swap",
});
