import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/knowledge-centre");

export default function KnowledgeCentreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
