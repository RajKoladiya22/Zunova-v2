import { Anek_Devanagari } from "next/font/google";

// Hindi font. Imported only by the /hi layout, so other pages do not download it.
export const anekDevanagari = Anek_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-anek-deva",
  display: "swap",
});
