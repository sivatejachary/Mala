import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/admin-login");

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
