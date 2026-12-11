import type { Metadata } from "next";
import { getNoticeMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getNoticeMetadata(id);
}

export default function NoticeDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
