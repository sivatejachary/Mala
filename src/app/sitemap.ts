import type { MetadataRoute } from "next";
import {
  GOVERNMENT_SCHEMES,
  REGIONAL_INITIATIVES,
  SITE_ASSETS,
} from "@/lib/malamahanadu-data";
import { getSiteUrl, toAbsoluteAssetUrl } from "@/lib/seo";
import { getCmsOverrides } from "@/lib/server/repositories";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    images?: string[];
  }[] = [
    {
      path: "",
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${siteUrl}/icon-512.png`,
        SITE_ASSETS.heroBannerPrimary,
        SITE_ASSETS.heroBannerLeadersWide,
        SITE_ASSETS.posterCredentials,
      ],
    },
    {
      path: "/about",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${siteUrl}/icon-512.png`, SITE_ASSETS.ambedkar, SITE_ASSETS.gathering1],
    },
    { path: "/membership", changeFrequency: "weekly", priority: 0.9 },
    { path: "/knowledge-centre", changeFrequency: "weekly", priority: 0.9 },
    {
      path: "/key-persons",
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        SITE_ASSETS.chennaiah,
        SITE_ASSETS.venkateswarlu,
        SITE_ASSETS.ranjithKumar,
        SITE_ASSETS.koteswaraRao,
        SITE_ASSETS.bhaindlaSrinivas,
        SITE_ASSETS.pvRao,
      ],
    },
    {
      path: "/important-persons",
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        SITE_ASSETS.vSudhakar,
        SITE_ASSETS.mSarla,
      ],
    },
    { path: "/district-persons", changeFrequency: "weekly", priority: 0.85 },
    { path: "/social-media", changeFrequency: "daily", priority: 0.85 },
    {
      path: "/gallery",
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        SITE_ASSETS.posterCredentials,
        SITE_ASSETS.posterGoldenCrowd,
        SITE_ASSETS.posterTricolorRally,
        SITE_ASSETS.chennaiahRanjithRoster,
        SITE_ASSETS.gathering2,
      ],
    },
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
    ...(route.images
      ? {
          images: route.images.map((img) => toAbsoluteAssetUrl(img, siteUrl)),
        }
      : {}),
  }));

  let initiatives = REGIONAL_INITIATIVES;
  let schemes = GOVERNMENT_SCHEMES;
  try {
    const overrides = await getCmsOverrides();
    if (overrides.te.regionalInitiatives) initiatives = overrides.te.regionalInitiatives;
    if (overrides.te.governmentSchemes) schemes = overrides.te.governmentSchemes;
  } catch {
    // Keep static defaults if DB unavailable during build
  }

  const noticeIds = Array.from(
    new Set([
      ...initiatives.map((item) => item.id),
      ...schemes.map((item) => item.id),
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
