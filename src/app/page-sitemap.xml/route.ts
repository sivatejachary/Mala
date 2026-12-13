import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Legacy compatibility endpoint for WordPress-style /page-sitemap.xml
 * referenced in Google Search Console, dynamically mirrored from app/sitemap.ts.
 */
export async function GET() {
  const entries = await sitemap();
  const urlsXml = entries
    .map((entry) => {
      const lastMod =
        entry.lastModified instanceof Date
          ? entry.lastModified.toISOString()
          : typeof entry.lastModified === "string"
            ? entry.lastModified
            : new Date().toISOString();
      const changeFreq = entry.changeFrequency ? `\n    <changefreq>${escapeXml(String(entry.changeFrequency))}</changefreq>` : "";
      const priority =
        typeof entry.priority === "number"
          ? `\n    <priority>${entry.priority.toFixed(1)}</priority>`
          : "";

      return `  <url>\n    <loc>${escapeXml(entry.url)}</loc>\n    <lastmod>${escapeXml(lastMod)}</lastmod>${changeFreq}${priority}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
