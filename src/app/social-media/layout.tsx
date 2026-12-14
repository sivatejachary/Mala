import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/social-media");

export default function SocialMediaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
