import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/sitemap");

export default function SitemapPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
