import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/donations");

export default function DonationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
