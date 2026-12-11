import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/district-persons");

export default function DistrictPersonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
