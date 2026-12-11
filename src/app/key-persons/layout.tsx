import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/key-persons");

export default function KeyPersonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
