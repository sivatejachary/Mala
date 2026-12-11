import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/privacy-policy");

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
