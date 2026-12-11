import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/admin");

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
