import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/site";

type PageSeo = { title: string; description: string; path: string; type?: "website" | "article"; image?: string; imageAlt?: string };

export function pageMetadata({ title, description, path, type = "website", image = "/images/og-kmrshift.jpg", imageAlt = "KMR Shift software products and custom systems" }: PageSeo): Metadata {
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
      images: [{ url: `${siteUrl}${image}`, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: [`${siteUrl}${image}`],
    },
  };
}
