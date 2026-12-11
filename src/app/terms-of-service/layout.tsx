import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/terms-of-service");

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
