import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

const AI_CRAWLER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "CCBot",
  "Google-Extended",
  "ClaudeBot",
  "anthropic-ai",
  "Bytespider",
  "Amazonbot",
  "Omgilibot",
  "FacebookBot",
  "PerplexityBot",
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      {
        userAgent: "Google-Favicon",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-login", "/data/"],
      },
      ...AI_CRAWLER_AGENTS.map((agent) => ({
        userAgent: agent,
        disallow: "/",
      })),
    ],
    sitemap: [`${siteUrl}/sitemap.xml`, `${siteUrl}/page-sitemap.xml`],
  };
}
