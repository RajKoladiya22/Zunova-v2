import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zunova",
    short_name: "Zunova",
    description:
      "Everyday protein, hydration and a ginger lozenge for Indian homes. Join the waitlist.",
    start_url: "/",
    display: "standalone",
    background_color: "#F1EDF1",
    theme_color: "#00423F",
    lang: "en",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
