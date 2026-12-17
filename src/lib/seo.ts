import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/site";

type PageSeo = { title: string; description: string; path: string; type?: "website" | "article" };

export function pageMetadata({ title, description, path, type = "website" }: PageSeo): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url,
      siteName,
      type,
      locale: "en_GB",
      images: [{ url: `${siteUrl}/brand/kmrshift.webp`, alt: "KMR Shift" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [`${siteUrl}/brand/kmrshift.webp`],
    },
  };
}
