import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17T00:00:00.000Z");
  const routes: [string, number][] = [
    ["/", 1], ["/products/ai-assisted-dental-clinic", 0.95], ["/book-demo", 0.9],
    ["/products", 0.85], ["/products/pharmacy-software", 0.85], ["/services", 0.85],
    ["/services/legacy-modernization", 0.85], ["/services/custom-software", 0.85], ["/services/web-app-development", 0.9], ["/services/automation", 0.9],
    ["/contact", 0.8], ["/about", 0.7], ["/blog", 0.7],
    ["/data-security", 0.55], ["/privacy", 0.45],
  ];
  return [
    ...routes.map(([path, priority]) => ({ url: `${siteUrl}${path === "/" ? "" : path}`, lastModified, changeFrequency: "monthly" as const, priority })),
    ...blogPosts.map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: new Date(`${post.date}T00:00:00.000Z`), changeFrequency: "yearly" as const, priority: 0.65 })),
  ];
}
