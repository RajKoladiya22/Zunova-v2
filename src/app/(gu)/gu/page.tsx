import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistApp } from "@/components/WaitlistApp";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("gu");

export default function GujaratiHome() {
  return (
    <>
      <JsonLd lang="gu" />
      <WaitlistApp lang="gu" />
    </>
  );
}
