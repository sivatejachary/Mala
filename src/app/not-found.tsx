"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { useLocale } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";

export default function NotFound() {
  const locale = useLocale();
  const t = getUiCopy(locale).legal;

  return (
    <SiteShell showFloatingToast={false}>
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
        <p className="text-6xl font-extrabold text-[#0747a6]">404</p>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1a232c]">
          {t.notFoundHeading}
        </h1>
        <p className="text-sm text-slate-600">
          {t.notFoundDesc}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-5 py-2.5 text-sm font-bold text-white transition-colors"
        >
          <Home className="size-4" />
          {t.notFoundBtn}
        </Link>
      </div>
    </SiteShell>
  );
}
