import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/langs";
import { pageUrl, sitemapAlternates } from "@/lib/seo";

// One entry per language page, each listing all the others as hreflang alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = sitemapAlternates();
  return LANGS.map((item) => ({
    url: pageUrl(item.id),
    alternates: { languages },
  }));
}
