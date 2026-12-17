import type { Metadata } from "next";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { HomePortal } from "@/components/sites/malamahanadu/HomePortal";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "te-IN": "/",
      "en-IN": "/",
    },
  },
};

export default function HomePage() {
  return (
    <SiteShell>
      <HomePortal />
    </SiteShell>
  );
}
