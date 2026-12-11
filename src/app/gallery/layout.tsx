import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/gallery");

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
