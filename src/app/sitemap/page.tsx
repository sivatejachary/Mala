"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { useLocale } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";

export default function SitemapPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).legal;

  return (
    <SiteShell>
      <PageBanner
        title={t.sitemapTitle}
        subtitle={t.sitemapSub}
        breadcrumb={t.sitemapTitle}
      />
      <div className="mx-auto max-w-[1240px] px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.sitemapGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
          >
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6] border-b border-slate-200 pb-2">
              {group.title}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-[#0747a6] hover:underline"
                  >
                    <ArrowRight className="size-3.5 text-[#018141]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SiteShell>
  );
}
