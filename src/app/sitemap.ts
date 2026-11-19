import type { MetadataRoute } from "next";

import { siteUrl } from "~/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/projects/bopkit`,
      lastModified: new Date("2026-02-21"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
