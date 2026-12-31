import type { Lang } from "@/lib/langs";
import { pageJsonLd } from "@/lib/seo";

// Server-rendered structured data, as the Next.js JSON-LD guide recommends.
export function JsonLd({ lang }: { lang: Lang }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(pageJsonLd(lang)).replace(/</g, "\\u003c"),
      }}
    />
  );
}
