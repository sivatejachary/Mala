import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/verify");

export default function VerifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
