import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistApp } from "@/components/WaitlistApp";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("hi");

export default function HindiHome() {
  return (
    <>
      <JsonLd lang="hi" />
      <WaitlistApp lang="hi" />
    </>
  );
}
