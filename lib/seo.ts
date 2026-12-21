import type { Metadata } from "next";
import { SITE } from "./site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, type: "website", locale: "en_IN", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
    // keep the share image on every page

  };
}
