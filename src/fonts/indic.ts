import {
  Anek_Devanagari,
  Anek_Gujarati,
  Anek_Gurmukhi,
  Anek_Malayalam,
  Anek_Tamil,
  Anek_Telugu,
} from "next/font/google";
import type { PathLang } from "@/lib/langs";

// Indian-script fonts. Each page sets --font-indic to its own script's font, and
// browsers only download a font that the page actually uses. They are not preloaded:
// the language pages share one layout, so a preload would make every page download
// every script.
const devanagari = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});
const gujarati = Anek_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});
const gurmukhi = Anek_Gurmukhi({
  subsets: ["gurmukhi"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});
const malayalam = Anek_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});
const tamil = Anek_Tamil({
  subsets: ["tamil"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});
const telugu = Anek_Telugu({
  subsets: ["telugu"],
  variable: "--font-indic",
  display: "swap",
  preload: false,
});

export const INDIC_FONT: Record<PathLang, { variable: string }> = {
  hi: devanagari,
  mr: devanagari,
  gu: gujarati,
  pa: gurmukhi,
  ml: malayalam,
  ta: tamil,
  te: telugu,
};
