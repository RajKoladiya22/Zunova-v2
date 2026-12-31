import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistApp } from "@/components/WaitlistApp";
import { TEXT } from "@/lib/copy";
import { isPathLang } from "@/lib/langs";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isPathLang(lang) ? pageMetadata(lang) : { title: "Page not found | Zunova" };
}

export default async function LanguageHome({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isPathLang(lang)) notFound();

  return (
    <>
      <JsonLd lang={lang} />
      <WaitlistApp lang={lang} t={TEXT[lang]} />
    </>
  );
}
