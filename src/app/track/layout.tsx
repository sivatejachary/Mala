import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/track");

export default function TrackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
