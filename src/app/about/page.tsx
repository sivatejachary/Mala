"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, ShieldCheck, Sparkles, Users } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { DigitalMovementSection } from "@/components/sites/malamahanadu/DigitalMovementSection";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { useLocale, usePortalContent } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).about;
  const content = usePortalContent();
  const [openAccordion, setOpenAccordion] = useState<string>(
    content.historicalAccordions[0]?.id ?? "origin",
  );

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
              {content.visionMission.aboutHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {content.visionMission.aboutDescription}
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {content.visionMission.orgDescription}
            </p>
            <div className="rounded-xl border border-blue-200 bg-[#e5f0ff]/45 p-4 space-y-1">
              <p className="text-xs font-extrabold tracking-wide text-[#0747a6]">
                {content.organizationObjective.heading}
              </p>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                {content.organizationObjective.text}
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0747a6] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#018141] transition-colors"
              >
                {t.joinBtn}
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/key-persons"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#1a232c] hover:border-[#0747a6]"
              >
                {t.meetLeadersBtn}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <Image
              src={optimizeCloudinaryImageUrl(SITE_ASSETS.gathering1, 640)}
              alt={locale === "en" ? "Poster Unveiling at Dr. B.R. Ambedkar Statue" : "అంబేద్కర్ విగ్రహం వద్ద పోస్టర్ ఆవిష్కరణ"}
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-56 object-cover rounded-xl border-2 border-[#0747a6]/20 shadow-md"
            />
            <Image
              src={optimizeCloudinaryImageUrl(SITE_ASSETS.gathering2, 640)}
              alt={locale === "en" ? "Mala Mahanadu State Executive & Solidarity Meeting" : "మాల మహానాడు రాష్ట్ర కార్యవర్గ & ఐక్యతా సభ"}
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
              className="w-full h-56 object-cover rounded-xl border-2 border-[#ffcb05] shadow-md"
            />
          </div>
        </section>

        <section id="vision-mission" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#fffdf6] border border-amber-200 p-6 shadow-sm space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded bg-[#0747a6] px-3 py-1.5 text-xs font-bold leading-none text-white">
              <Sparkles className="size-3.5 shrink-0 text-[#ffcb05]" />
              <span>{content.visionMission.vision.title}</span>
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1e3a8a]">
              {t.visionHeading}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {content.visionMission.vision.description}
            </p>
          </div>

          <div className="rounded-2xl bg-[#fffdf6] border border-amber-200 p-6 shadow-sm space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded bg-[#018141] px-3 py-1.5 text-xs font-bold leading-none text-white">
              <ShieldCheck className="size-3.5 shrink-0 text-[#ffcb05]" />
              <span>{content.visionMission.mission.title}</span>
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#1e3a8a]">
              {t.missionHeading}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {content.visionMission.mission.description}
            </p>
            <ul className="space-y-2 pt-2 border-t border-amber-200/70">
              {content.visionMission.missionPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="size-4 text-[#018141] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="core-activities" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
              {t.coreActivitiesHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.coreActivitiesSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {content.coreActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-[#0747a6] transition-colors space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="size-8 rounded-lg bg-[#0747a6] text-[#ffcb05] font-extrabold text-sm inline-flex items-center justify-center shrink-0">
                    {act.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1a232c]">
                    {act.title}
                  </h3>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {act.bullets.map((bullet, bIdx) => (
                    <li key={`${act.id}-b-${bIdx}`} className="flex items-start gap-2">
                      <span className="text-[#018141] font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#1a1f37] via-[#0747a6] to-[#018141] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-md">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#ffcb05] px-3 py-1 text-xs font-extrabold text-[#1a232c]">
                {content.visionMission.summaryTitle}
              </span>
              <p className="text-sm sm:text-base text-blue-50 leading-relaxed font-medium">
                {content.visionMission.summaryDescription}
              </p>
            </div>
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ffcb05] px-5 py-2.5 text-sm font-bold text-[#1a232c] hover:bg-[#f5b800] transition-colors shrink-0"
            >
              <span>{t.knowledgeCentreCta}</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        <DigitalMovementSection />

        <section id="key-elements" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
              {t.keyElementsHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {t.keyElementsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.keyElements.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#0747a6] transition-colors space-y-2"
              >
                <span className="inline-flex size-9 rounded-full bg-[#ffcb05] text-[#1a232c] font-bold text-sm items-center justify-center">
                  0{idx + 1}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="historical-background" className="space-y-6">
          <div className="rounded-2xl bg-[#f4f6f9] border border-slate-200 p-6 sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold tracking-wider text-[#018141]">
                {t.historySuper}
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6] mt-1">
                {t.historyHeading}
              </h2>
            </div>

            <div className="space-y-3">
              {content.historicalAccordions.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#fffdf6] transition-colors cursor-pointer"
                    >
                      <div>
                        <h3 className="text-base font-bold text-[#1a232c]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={cn(
                          "size-5 text-[#0747a6] shrink-0 transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100 space-y-3 text-sm text-slate-700 leading-relaxed">
                        {item.content.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-slate-200">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                <Users className="size-4 text-[#0747a6]" />
                {t.historyFooterNote}
              </span>
              <Link
                href="/district-persons"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0747a6] hover:underline"
              >
                {t.viewDistrictsLink}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
