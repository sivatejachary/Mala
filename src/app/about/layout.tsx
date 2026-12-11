import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/about");

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
