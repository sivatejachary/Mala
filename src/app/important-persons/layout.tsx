import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/important-persons");

export default function ImportantPersonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
