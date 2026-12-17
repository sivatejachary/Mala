"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Search,
  ShieldCheck,
} from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { useLocale, usePortalContent } from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";
import type { KnowledgeCentreArticle } from "@/types/malamahanadu";

type TopicFilter = "all" | KnowledgeCentreArticle["category"];

function subscribeNoop(): () => void {
  return () => {};
}

export default function KnowledgeCentrePage() {
  const locale = useLocale();
  const content = usePortalContent();
  const t = getUiCopy(locale).knowledgeCentre;

  const urlQuery = useSyncExternalStore(
    subscribeNoop,
    () => new URLSearchParams(window.location.search).get("q")?.trim() ?? "",
    () => "",
  );
  const [queryOverride, setQueryOverride] = useState<string | null>(null);
  const query = queryOverride ?? urlQuery;
  const [topic, setTopic] = useState<TopicFilter>("all");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return content.knowledgeCentre.filter((item) => {
      const topicMatch = topic === "all" || item.category === topic;
      if (!topicMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyPoints.some((pt) => pt.toLowerCase().includes(q))
      );
    });
  }, [content.knowledgeCentre, query, topic]);

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-12">
        {/* Filter & Search Bar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="relative">
            <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQueryOverride(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {t.filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTopic(tab.id)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  topic === tab.id
                    ? "bg-[#0747a6] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-[#e5f0ff] hover:text-[#0747a6]",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Knowledge Guides Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-[#fffdf6] p-10 text-center space-y-2">
              <Search className="size-7 text-[#0747a6]/60 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                {locale === "en"
                  ? "No knowledge guides match your search or selected topic."
                  : "మీ శోధన లేదా ఎంచుకున్న అంశానికి తగిన మార్గదర్శకాలు కనుగొనబడలేదు."}
              </p>
            </div>
          ) : (
            filteredArticles.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4 hover:border-[#0747a6] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f0ff] px-3 py-1 text-[11px] font-bold text-[#0747a6]">
                    <BookOpen className="size-3.5" />
                    <span>{article.badge}</span>
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#1a232c] leading-snug">
                  {article.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {article.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {article.keyPoints.map((point, idx) => (
                    <li
                      key={`${article.id}-pt-${idx}`}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="size-4 text-[#018141] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {article.actionHref && article.actionLabel && (
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href={article.actionHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#d71920] hover:underline"
                  >
                    <span>{article.actionLabel}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              )}
            </article>
            ))
          )}
        </section>

        {/* 5 Core Activities Section */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
              {t.activitiesHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.activitiesSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.coreActivities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-2xl border border-slate-200 bg-[#fffdf6] p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="size-8 rounded-lg bg-[#0747a6] text-[#ffcb05] font-extrabold text-sm inline-flex items-center justify-center shrink-0">
                    {activity.badge}
                  </span>
                  <h3 className="font-bold text-base text-[#1a232c]">
                    {activity.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {activity.bullets.map((bullet, bIdx) => (
                    <li key={`${activity.id}-b-${bIdx}`} className="flex items-start gap-2">
                      <span className="text-[#018141] font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Application Tracking Callout */}
        <section className="rounded-2xl bg-gradient-to-r from-[#1a1f37] via-[#0747a6] to-[#018141] p-6 sm:p-8 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#ffcb05] text-xs font-bold">
              <ShieldCheck className="size-4" />
              <span>{t.bannerTitle}</span>
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold">
              {t.trackBannerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              {t.trackBannerDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/track"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ffcb05] px-5 py-2.5 text-sm font-bold text-[#1a232c] hover:bg-[#f5b800] transition-colors"
            >
              <span>{t.trackBtn}</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/complaints"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
            >
              {t.applyBtn}
            </Link>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
