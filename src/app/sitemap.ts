import type { MetadataRoute } from "next";
import {
  GOVERNMENT_SCHEMES,
  REGIONAL_INITIATIVES,
} from "@/lib/malamahanadu-data";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/about", changeFrequency: "weekly", priority: 0.9 },
    { path: "/membership", changeFrequency: "weekly", priority: 0.9 },
    { path: "/knowledge-centre", changeFrequency: "weekly", priority: 0.9 },
    { path: "/key-persons", changeFrequency: "weekly", priority: 0.85 },
    { path: "/district-persons", changeFrequency: "weekly", priority: 0.85 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.85 },
    { path: "/complaints", changeFrequency: "weekly", priority: 0.8 },
    { path: "/track", changeFrequency: "weekly", priority: 0.8 },
    { path: "/donations", changeFrequency: "monthly", priority: 0.75 },
    { path: "/verify", changeFrequency: "monthly", priority: 0.7 },
    { path: "/sitemap", changeFrequency: "monthly", priority: 0.5 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.4 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const noticeIds = Array.from(
    new Set([
      ...REGIONAL_INITIATIVES.map((item) => item.id),
      ...GOVERNMENT_SCHEMES.map((item) => item.id),
    ]),
  );

  const noticeEntries: MetadataRoute.Sitemap = noticeIds.map((id) => ({
    url: `${siteUrl}/notices/${encodeURIComponent(id)}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticEntries, ...noticeEntries];
}
