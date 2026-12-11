"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, FileText, Landmark, X } from "lucide-react";
import {
  filterByRegion,
  getPortalContent,
  getUiCopy,
} from "@/lib/malamahanadu-i18n";
import { useLocale, useRegion } from "@/lib/malamahanadu-store";
import type {
  GovernmentSchemeCategory,
  GovernmentSchemeItem,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

const CATEGORY_OPTIONS: GovernmentSchemeCategory[] = [
  "education",
  "employment",
  "housing",
  "welfare",
];

/**
 * Scrollable official government-portal bulletin listing SC welfare schemes
 * and notifications with alternating rows and an application details modal.
 */
export function GovernmentSchemesBoard() {
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.schemesBoard;
  const content = getPortalContent(locale);

  const [categoryFilter, setCategoryFilter] = useState<
    "all" | GovernmentSchemeCategory
  >("all");
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);

  const scopedSchemes = filterByRegion(content.governmentSchemes, region);
  const visibleSchemes =
    categoryFilter === "all"
      ? scopedSchemes
      : scopedSchemes.filter((s) => s.category === categoryFilter);

  const selectedScheme: GovernmentSchemeItem | null = selectedSchemeId
    ? content.governmentSchemes.find((s) => s.id === selectedSchemeId) ?? null
    : null;

  return (
    <section
      id="government-schemes"
      className="mx-auto max-w-[1240px] px-4 py-4"
    >
      <div className="rounded-lg border border-[#b4cbd8] bg-white shadow-sm overflow-hidden">
        {/* Government Bulletin Header Bar */}
        <div className="bg-[#0099c6] text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Landmark className="size-5 shrink-0 text-white" />
            <h2 className="text-base sm:text-xl font-bold tracking-wide leading-tight">
              {t.heading}
            </h2>
            <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold leading-none text-white">
              {ui.regionSwitcher.scopeHints[region]} • {visibleSchemes.length}{" "}
              {t.countSuffix}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid="scheme-filter-all"
              onClick={() => setCategoryFilter("all")}
              className={cn(
                "inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold leading-none transition-colors cursor-pointer",
                categoryFilter === "all"
                  ? "bg-white text-[#007a9e] shadow-2xs"
                  : "bg-white/15 text-white hover:bg-white/25",
              )}
            >
              {t.allFilter}
            </button>
            {CATEGORY_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                data-testid={`scheme-filter-${cat}`}
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  "inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold leading-none transition-colors cursor-pointer",
                  categoryFilter === cat
                    ? "bg-white text-[#007a9e] shadow-2xs"
                    : "bg-white/15 text-white hover:bg-white/25",
                )}
              >
                {t.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Alternating Cream / Light-Blue Notification Rows */}
        <div
          data-testid="government-schemes-list"
          className="gov-scroll max-h-[430px] sm:max-h-[470px] overflow-y-scroll divide-y divide-[#cbd8e0]"
        >
          {visibleSchemes.map((scheme, idx) => (
            <button
              key={scheme.id}
              type="button"
              data-testid={`scheme-row-${scheme.id}`}
              onClick={() => setSelectedSchemeId(scheme.id)}
              className={cn(
                "group w-full text-left px-4 py-3 sm:px-5 sm:py-3.5 transition-colors cursor-pointer block",
                idx % 2 === 0 ? "bg-[#f5f3e4]" : "bg-[#e8f0f4]",
                "hover:bg-[#dcebf4]",
              )}
            >
              <p className="text-[13px] sm:text-sm font-bold leading-relaxed text-[#0b3d70]">
                <span>{scheme.prefix} </span>
                <span>{scheme.headline}</span>
                <span>
                  {" "}
                  ({scheme.notificationNo}) - ({t.publishedLabel}{" "}
                  {scheme.publishedDate}) -{" "}
                </span>
                <span className="text-[#e11d24] group-hover:underline font-extrabold whitespace-nowrap">
                  {t.clickHere}
                </span>
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Scheme Notification & Portal Modal */}
      {selectedScheme && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl rounded-xl bg-white overflow-hidden shadow-2xl border border-[#b4cbd8] max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0099c6] text-white">
              <div className="flex flex-wrap items-center gap-2 min-w-0 pr-3">
                <span className="inline-flex items-center rounded bg-white px-2 py-1 text-[11px] font-bold leading-none text-[#007a9e]">
                  {selectedScheme.notificationNo}
                </span>
                <span className="inline-flex items-center rounded bg-[#ffcb05] px-2 py-1 text-[11px] font-bold leading-none text-[#1a232c]">
                  {ui.home.regionBadges[selectedScheme.region]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSchemeId(null)}
                aria-label={t.closeLabel}
                className="rounded-full p-1 hover:bg-white/20 cursor-pointer shrink-0"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm text-slate-700">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {t.publishedLabel} {selectedScheme.publishedDate} •{" "}
                  {selectedScheme.department}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0b3d70] leading-snug">
                  {selectedScheme.headline}
                </h3>
              </div>

              <div className="rounded-lg bg-[#e8f0f4] border border-[#cbd8e0] p-3.5">
                <p className="text-xs font-bold text-[#0747a6] mb-1">
                  {t.benefitLabel}
                </p>
                <p className="text-sm text-[#1a232c] font-medium leading-relaxed">
                  {selectedScheme.benefitSummary}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-[#018141] mb-1">
                  {t.eligibilityLabel}
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedScheme.eligibility}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-[#0747a6] mb-2">
                  {t.docsLabel}
                </p>
                <ul className="space-y-1.5">
                  {selectedScheme.requiredDocs.map((doc) => (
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

            <div className="px-5 py-3.5 bg-[#f5f3e4] border-t border-[#cbd8e0] flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/complaints"
                onClick={() => setSelectedSchemeId(null)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#0747a6] bg-white px-3.5 py-2 text-xs font-bold leading-none text-[#0747a6] hover:bg-[#e5f0ff] transition-colors"
              >
                <FileText className="size-3.5 shrink-0" />
                <span>{t.helpdeskBtn}</span>
              </Link>

              <a
                href={selectedScheme.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0099c6] hover:bg-[#007a9e] px-4 py-2 text-xs font-bold leading-none text-white transition-colors"
              >
                <span>{selectedScheme.officialPortalLabel}</span>
                <ExternalLink className="size-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
