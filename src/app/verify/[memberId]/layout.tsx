import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ memberId: string }>;
}): Promise<Metadata> {
  const { memberId } = await params;
  return buildRouteMetadata({
    path: `/verify/${encodeURIComponent(memberId)}`,
    title: "సభ్యుని గుర్తింపు తనిఖీ | Member Verification",
    description: "Mala Mahanadu member ID verification result.",
    noIndex: true,
  });
}

export default function VerifyMemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
