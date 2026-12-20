import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-20T00:00:00.000Z",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: "2026-12-20T00:00:00.000Z",
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: "2026-12-20T00:00:00.000Z",
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/llms.txt`,
      lastModified: "2026-12-20T00:00:00.000Z",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
