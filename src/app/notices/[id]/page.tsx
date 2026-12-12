"use client";

import React, { use } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  Printer,
} from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { useLocale, usePortalContent } from "@/lib/malamahanadu-store";

export default function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  let decodedId = id;
  try {
    decodedId = decodeURIComponent(id);
  } catch {
    decodedId = id;
  }

  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.noticePage;
  const s = ui.schemesBoard;
  const content = usePortalContent();

  const govScheme =
    content.governmentSchemes.find((item) => item.id === decodedId) ?? null;
  const initiative =
    content.regionalInitiatives.find((item) => item.id === decodedId) ?? null;

  const title = govScheme?.headline ?? initiative?.title ?? t.bannerTitle;
  const safeOfficialUrl = (() => {
    const raw = govScheme?.officialUrl?.trim() ?? "";
    if (!raw || /^(javascript|data|vbscript):/i.test(raw)) return "";
    return /^www\./i.test(raw) ? `https://${raw}` : raw;
  })();
  const safeInitiativeHref = (() => {
    const raw = initiative?.href?.trim() ?? "/";
    if (!raw || /^(javascript|data|vbscript):/i.test(raw)) return "/";
    return raw;
  })();

  return (
    <SiteShell>
      <div className="no-print">
        <PageBanner
          title={title}
          subtitle={t.bannerSub}
          breadcrumb={t.breadcrumb}
          badge={
            govScheme
              ? govScheme.notificationNo
              : initiative
                ? ui.home.categoryLabels[initiative.category]
                : t.badge
          }
        />
      </div>

      <div className="mx-auto max-w-[960px] px-4 py-10 space-y-6">
        {govScheme ? (
          <article className="rounded-lg border border-[#b4cbd8] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#0099c6] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Landmark className="size-5 shrink-0" />
                <span className="inline-flex items-center rounded bg-white px-2.5 py-1 text-xs font-bold leading-none text-[#007a9e]">
                  {govScheme.notificationNo}
                </span>
                <span className="inline-flex items-center rounded bg-[#ffcb05] px-2.5 py-1 text-xs font-bold leading-none text-[#1a232c]">
                  {ui.home.regionBadges[govScheme.region]}
                </span>
              </div>
              <span className="text-xs font-semibold text-white/95">
                {s.publishedLabel} {govScheme.publishedDate}
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5 text-sm text-slate-700">
              <div>
                <p className="text-xs font-bold text-[#018141]">
                  {s.deptLabel} {govScheme.department}
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0b3d70] leading-snug">
                  {govScheme.prefix} {govScheme.headline}
                </h2>
              </div>

              <div className="rounded-lg bg-[#e8f0f4] border border-[#cbd8e0] p-4">
                <p className="text-xs font-bold text-[#0747a6] mb-1">
                  {s.benefitLabel}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#1a232c] leading-relaxed">
                  {govScheme.benefitSummary}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-[#018141] mb-1">
                  {s.eligibilityLabel}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {govScheme.eligibility}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-[#0747a6] mb-2">
                  {s.docsLabel}
                </p>
                <ul className="space-y-2">
                  {govScheme.requiredDocs.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="size-4 text-[#018141] shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="no-print px-5 py-4 bg-[#f5f3e4] border-t border-[#cbd8e0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold leading-none text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="size-3.5 shrink-0" />
                  <span>{t.backHomeBtn}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0747a6] bg-white px-3.5 py-2 text-xs font-bold leading-none text-[#0747a6] hover:bg-[#e5f0ff] cursor-pointer"
                >
                  <Printer className="size-3.5 shrink-0" />
                  <span>{t.printBtn}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/complaints"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#018141] bg-white px-3.5 py-2 text-xs font-bold leading-none text-[#018141] hover:bg-emerald-50"
                >
                  <FileText className="size-3.5 shrink-0" />
                  <span>{s.helpdeskBtn}</span>
                </Link>
                {safeOfficialUrl && (
                  <a
                    href={safeOfficialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0099c6] hover:bg-[#007a9e] px-4 py-2 text-xs font-bold leading-none text-white"
                  >
                    <span>{govScheme.officialPortalLabel}</span>
                    <ExternalLink className="size-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ) : initiative ? (
          <article className="rounded-lg border border-[#b4cbd8] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#0099c6] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded bg-white px-2.5 py-1 text-xs font-bold leading-none text-[#007a9e]">
                  {ui.home.categoryLabels[initiative.category]}
                </span>
                <span className="inline-flex items-center rounded bg-[#ffcb05] px-2.5 py-1 text-xs font-bold leading-none text-[#1a232c]">
                  {ui.home.regionBadges[initiative.region]}
                </span>
              </div>
              <span className="text-xs font-semibold text-white/95">
                {initiative.subtitle}
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5 text-sm text-slate-700">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0b3d70] leading-snug">
                  {initiative.title}
                </h2>
              </div>

              <div className="rounded-lg bg-[#f5f3e4] border border-[#cbd8e0] p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#0747a6]">
                  {t.summaryHeading}
                </p>
                <p className="text-sm sm:text-base text-[#1a232c] leading-relaxed">
                  {initiative.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-lg bg-[#e8f0f4] border border-[#cbd8e0] p-3.5 space-y-1">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#0747a6]">
                    <MapPin className="size-4 shrink-0" />
                    <span>{t.scopeLabel}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#1a232c]">
                    {initiative.locationOrScope}
                  </p>
                </div>

                <div className="rounded-lg bg-[#e8f0f4] border border-[#cbd8e0] p-3.5 space-y-1">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#018141]">
                    <Calendar className="size-4 shrink-0" />
                    <span>{t.scheduleLabel}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#1a232c]">
                    {initiative.scheduleOrBenefit}
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print px-5 py-4 bg-[#f5f3e4] border-t border-[#cbd8e0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold leading-none text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="size-3.5 shrink-0" />
                  <span>{t.backHomeBtn}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0747a6] bg-white px-3.5 py-2 text-xs font-bold leading-none text-[#0747a6] hover:bg-[#e5f0ff] cursor-pointer"
                >
                  <Printer className="size-3.5 shrink-0" />
                  <span>{t.printBtn}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/complaints"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#018141] bg-white px-3.5 py-2 text-xs font-bold leading-none text-[#018141] hover:bg-emerald-50"
                >
                  <FileText className="size-3.5 shrink-0" />
                  <span>{s.helpdeskBtn}</span>
                </Link>
                <Link
                  href={safeInitiativeHref}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0099c6] hover:bg-[#007a9e] px-4 py-2 text-xs font-bold leading-none text-white"
                >
                  <span>{initiative.ctaLabel}</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </article>
        ) : (
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-8 text-center space-y-3">
            <AlertTriangle className="size-10 text-[#d71920] mx-auto" />
            <h2 className="text-xl font-bold text-[#d71920]">
              {t.notFoundTitle}
            </h2>
            <p className="text-sm text-slate-600">{t.notFoundDesc}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0747a6] px-4 py-2 text-xs font-bold text-white"
            >
              <ArrowLeft className="size-3.5 shrink-0" />
              <span>{t.backHomeBtn}</span>
            </Link>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
