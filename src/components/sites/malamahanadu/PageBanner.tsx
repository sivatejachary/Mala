"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { useLocale } from "@/lib/malamahanadu-store";

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  badge?: string;
}

export function PageBanner({
  title,
  subtitle,
  breadcrumb,
  badge,
}: PageBannerProps) {
  const locale = useLocale();
  const t = getUiCopy(locale).shell;

  return (
    <section className="bg-gradient-to-r from-[#1a1f37] via-[#0747a6] to-[#0b4fa2] text-white border-b-4 border-[#ffcb05]">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:py-12">
        <nav
          aria-label={t.breadcrumbAria}
          className="flex items-center gap-1.5 text-xs text-blue-100 mb-3"
        >
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#ffcb05]">
            <Home className="size-3.5" />
            <span>{t.breadcrumbHome}</span>
          </Link>
          <ChevronRight className="size-3.5 opacity-60" />
          <span className="font-semibold text-[#ffcb05]">{breadcrumb}</span>
        </nav>

        {badge && (
          <span className="inline-flex items-center rounded-full bg-[#ffcb05] px-3 py-1.5 text-[11px] font-bold leading-none tracking-wider text-[#1a232c] mb-2">
            {badge}
          </span>
        )}
        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold">
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-blue-100 max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
