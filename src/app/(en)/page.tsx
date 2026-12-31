import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { WaitlistApp } from "@/components/WaitlistApp";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en");

export default function Home() {
  return (
    <>
      <JsonLd lang="en" />
      <WaitlistApp lang="en" />
    </>
  );
}
