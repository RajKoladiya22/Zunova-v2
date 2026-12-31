import { Anek_Gujarati } from "next/font/google";

// Gujarati font. Imported only by the /gu layout, so other pages do not download it.
export const anekGujarati = Anek_Gujarati({
  subsets: ["gujarati"],
  variable: "--font-anek-guj",
  display: "swap",
});
