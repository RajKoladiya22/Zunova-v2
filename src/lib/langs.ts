// Languages the site is published in. English is at /, every other language at /<code>.
// This file holds no copy, so client components can import it without pulling in
// every translation.

export type Lang = "en" | "hi" | "gu" | "mr" | "pa" | "ml" | "ta" | "te";

/** Languages served by the shared /[lang] route: all except English. */
export type PathLang = Exclude<Lang, "en">;

export type LangInfo = {
  id: Lang;
  /** Native name, shown in the header language menu and the footer list. */
  name: string;
  /** Short label for the header switch. Languages without one are in the menu next to it. */
  label?: string;
  /** Page address. */
  path: string;
  /** Language tag for <html lang> and hreflang. */
  tag: string;
  /** Open Graph locale. */
  ogLocale: string;
};

export const LANGS: readonly LangInfo[] = [
  { id: "en", name: "English", label: "EN", path: "/", tag: "en-IN", ogLocale: "en_IN" },
  { id: "hi", name: "हिन्दी", label: "हिं", path: "/hi", tag: "hi-IN", ogLocale: "hi_IN" },
  { id: "gu", name: "ગુજરાતી", label: "ગુજ", path: "/gu", tag: "gu-IN", ogLocale: "gu_IN" },
  { id: "mr", name: "मराठी", path: "/mr", tag: "mr-IN", ogLocale: "mr_IN" },
  { id: "pa", name: "ਪੰਜਾਬੀ", path: "/pa", tag: "pa-IN", ogLocale: "pa_IN" },
  { id: "ml", name: "മലയാളം", path: "/ml", tag: "ml-IN", ogLocale: "ml_IN" },
  { id: "ta", name: "தமிழ்", path: "/ta", tag: "ta-IN", ogLocale: "ta_IN" },
  { id: "te", name: "తెలుగు", path: "/te", tag: "te-IN", ogLocale: "te_IN" },
];

export function isLang(value: unknown): value is Lang {
  return LANGS.some((item) => item.id === value);
}

export function isPathLang(value: unknown): value is PathLang {
  return value !== "en" && isLang(value);
}

export function langInfo(lang: Lang): LangInfo {
  return LANGS.find((item) => item.id === lang) ?? LANGS[0];
}
