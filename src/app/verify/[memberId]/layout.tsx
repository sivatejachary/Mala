import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  path: "/verify",
  title: "సభ్యుని గుర్తింపు తనిఖీ | Member Verification",
  description: "Mala Mahanadu member ID verification result.",
  noIndex: true,
});

export default function VerifyMemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
