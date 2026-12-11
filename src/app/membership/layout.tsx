import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/membership");

export default function MembershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
