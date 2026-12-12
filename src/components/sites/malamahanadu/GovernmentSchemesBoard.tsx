"use client";

import React, { useState } from "react";
import { Landmark } from "lucide-react";
import {
  filterByRegion,
  getUiCopy,
} from "@/lib/malamahanadu-i18n";
import { useLocale, usePortalContent, useRegion } from "@/lib/malamahanadu-store";
import type { GovernmentSchemeCategory, PortalRegion } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

const CATEGORY_OPTIONS: GovernmentSchemeCategory[] = [
  "education",
  "employment",
  "housing",
  "welfare",
];

/**
 * Scrollable official government-portal bulletin listing SC welfare schemes
 * and notifications with alternating rows that open full details in a new tab.
 */
export function GovernmentSchemesBoard() {
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.schemesBoard;
  const content = usePortalContent();

  const [categoryFilter, setCategoryFilter] = useState<
    "all" | GovernmentSchemeCategory
  >("all");
  const [trackedRegion, setTrackedRegion] = useState<PortalRegion>(region);
  if (trackedRegion !== region) {
    setTrackedRegion(region);
    setCategoryFilter("all");
  }

  const scopedSchemes = filterByRegion(content.governmentSchemes, region);
  const visibleSchemes =
    categoryFilter === "all"
      ? scopedSchemes
      : scopedSchemes.filter((s) => s.category === categoryFilter);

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
          {visibleSchemes.length === 0 ? (
            <div className="bg-[#f5f3e4] p-8 text-center text-sm font-medium text-slate-600">
              {locale === "en"
                ? "No welfare scheme notifications match this filter right now."
                : "ఈ విభాగంలో ప్రస్తుతానికి సంక్షేమ పథకాల ప్రకటనలు లేవు."}
            </div>
          ) : (
            visibleSchemes.map((scheme, idx) => (
              <a
                key={scheme.id}
                href={`/notices/${encodeURIComponent(scheme.id)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`scheme-row-${scheme.id}`}
                className={cn(
                  "group w-full text-left px-4 py-3 sm:px-5 sm:py-3.5 transition-colors block",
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
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
