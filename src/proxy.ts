import { NextResponse, type NextRequest } from "next/server";
import { isLang, langInfo } from "@/lib/langs";

// Sends old language links (/?lang=hi) to the real language page (/hi) with a 301 and
// keeps every other query value, such as UTM tags. This is not in next.config.ts because
// redirects there always pass the whole query on, so "lang" would stay in the address.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const lang = url.searchParams.get("lang");
  if (url.pathname !== "/" || !isLang(lang)) return NextResponse.next();

  url.pathname = langInfo(lang).path;
  url.searchParams.delete("lang");
  return NextResponse.redirect(url, 301);
}

// Runs only for /?lang=..., so normal page views never go through it.
export const config = {
  matcher: [{ source: "/", has: [{ type: "query", key: "lang" }] }],
};
