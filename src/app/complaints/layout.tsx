import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/complaints");

export default function ComplaintsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
