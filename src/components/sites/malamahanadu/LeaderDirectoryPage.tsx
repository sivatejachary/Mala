"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone, Quote, User, UserCheck, X } from "lucide-react";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { RegionSwitcher } from "@/components/sites/malamahanadu/RegionSwitcher";
import { useLocale, useRegion } from "@/lib/malamahanadu-store";
import { getScopedKeyLeaders, getUiCopy } from "@/lib/malamahanadu-i18n";
import type { KeyLeader } from "@/types/malamahanadu";

export interface LeaderDirectoryCopy {
  bannerTitle: string;
  bannerSub: string;
  breadcrumb: string;
  badge: string;
  detailsBtn: string;
  msgTitle: string;
  msgQuote: string;
  msgAuthor: string;
  closeLabel: string;
}

interface LeaderDirectoryPageProps {
  routePath: "/key-persons" | "/important-persons";
  leaders: readonly KeyLeader[];
  copy: LeaderDirectoryCopy;
  countSuffixEn: string;
  countSuffixTe: string;
}

function LeaderQuerySync({
  leaders,
  onSelectLeader,
}: {
  leaders: readonly KeyLeader[];
  onSelectLeader: (id: string) => void;
}) {
  const searchParams = useSearchParams();
  const leaderParam = searchParams.get("leader");
  const lastHandledRef = useRef<string | null>(null);

  useEffect(() => {
    const rawHash =
      typeof window !== "undefined" && window.location.hash.length > 1
        ? decodeURIComponent(window.location.hash.slice(1))
        : null;
    const targetId = leaderParam?.trim() || rawHash;
    if (!targetId) {
      lastHandledRef.current = null;
      return;
    }
    if (lastHandledRef.current === targetId) return;
    const matched = leaders.find((l) => l.id === targetId);
    if (!matched) return;
    lastHandledRef.current = targetId;
    if (leaderParam) {
      onSelectLeader(matched.id);
    }
    const timerId = window.setTimeout(() => {
      const cardEl = document.getElementById(matched.id);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 60);
    return () => window.clearTimeout(timerId);
  }, [leaderParam, leaders, onSelectLeader]);

  return null;
}

/** Shared leader card grid, region scope switcher, and biography modal for leadership directory routes. */
export function LeaderDirectoryPage({
  routePath,
  leaders,
  copy,
  countSuffixEn,
  countSuffixTe,
}: LeaderDirectoryPageProps) {
  const router = useRouter();
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const scopedLeaders = getScopedKeyLeaders(leaders, region);
  const [selectedLeaderId, setSelectedLeaderId] = useState<string | null>(null);
  const selectedLeader = selectedLeaderId
    ? leaders.find((l) => l.id === selectedLeaderId) ?? null
    : null;

  const closeModal = useCallback(() => {
    setSelectedLeaderId(null);
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).has("leader")
    ) {
      router.replace(routePath, { scroll: false });
    }
  }, [router, routePath]);

  useEffect(() => {
    if (!selectedLeaderId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedLeaderId, closeModal]);

  return (
    <SiteShell>
      <Suspense fallback={null}>
        <LeaderQuerySync
          leaders={leaders}
          onSelectLeader={setSelectedLeaderId}
        />
      </Suspense>

      <PageBanner
        title={copy.bannerTitle}
        subtitle={copy.bannerSub}
        breadcrumb={copy.breadcrumb}
        badge={copy.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-slate-200 bg-[#fffdf6] px-4 py-3.5 shadow-2xs">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-[#0747a6]">
              {ui.regionSwitcher.scopeHints[region]}
            </p>
            <p className="text-xs text-slate-600">
              {scopedLeaders.length} {locale === "en" ? countSuffixEn : countSuffixTe}
            </p>
          </div>
          <RegionSwitcher variant="prominent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scopedLeaders.map((leader) => (
            <article
              key={leader.id}
              id={leader.id}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#0747a6] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="bg-gradient-to-b from-[#e5f0ff] to-white pt-6 pb-4 px-5 flex flex-col items-center text-center border-b border-slate-100">
                  <div className="size-32 rounded-full border-4 border-white ring-4 ring-[#0747a6]/25 overflow-hidden shadow-md bg-slate-100 flex items-center justify-center">
                    {leader.image ? (
                      <Image
                        src={optimizeCloudinaryImageUrl(leader.image, 400)}
                        alt={leader.name}
                        width={256}
                        height={256}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <User className="size-14 text-slate-400" aria-label={leader.name} />
                    )}
                  </div>
                  <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0747a6]">
                    {leader.name}
                  </h2>
                  <p className="text-xs font-bold text-[#d71920] mt-1">
                    {leader.role}
                  </p>
                </div>

                <div className="p-5 space-y-2">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {leader.cardSummary}
                  </p>
                  <p className="text-xs text-slate-500">{leader.snippet}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLeaderId(leader.id)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-4 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  <UserCheck className="size-4" />
                  {copy.detailsBtn}
                </button>
              </div>
            </article>
          ))}
        </div>

        <section className="rounded-2xl bg-[#1a1f37] text-white p-6 sm:p-10 text-center max-w-4xl mx-auto shadow-lg border-t-4 border-[#ffcb05]">
          <Quote className="size-8 text-[#ffcb05] mx-auto mb-3" />
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#ffcb05] mb-3">
            {copy.msgTitle}
          </h2>
          <p className="text-sm sm:text-base text-blue-50 leading-relaxed italic">
            {copy.msgQuote}
          </p>
          <p className="mt-4 text-sm font-bold text-[#ffcb05]">
            {copy.msgAuthor}
          </p>
        </section>
      </div>

      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedLeader.name}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="bg-[#0747a6] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#ffcb05]">
                  {selectedLeader.name}
                </h3>
                <p className="text-xs text-blue-100">{selectedLeader.role}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={copy.closeLabel}
                className="rounded-full p-1.5 hover:bg-white/20 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-4 pb-4 border-b border-slate-200">
                {selectedLeader.image ? (
                  <Image
                    src={optimizeCloudinaryImageUrl(selectedLeader.image, 400)}
                    alt={selectedLeader.name}
                    width={192}
                    height={192}
                    decoding="async"
                    className="size-24 rounded-full object-cover object-top border-2 border-[#0747a6]"
                  />
                ) : (
                  <div
                    aria-label={selectedLeader.name}
                    className="size-24 rounded-full bg-slate-100 border-2 border-[#0747a6] flex items-center justify-center text-slate-400 shrink-0"
                  >
                    <User className="size-11" />
                  </div>
                )}
                <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {selectedLeader.location && (
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4 text-[#0747a6]" />
                      <span>{selectedLeader.location}</span>
                    </p>
                  )}
                  {selectedLeader.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="size-4 text-[#018141]" />
                      <a
                        href={`tel:${selectedLeader.phone.replace(/\s+/g, "")}`}
                        className="font-semibold text-[#0747a6] hover:underline"
                      >
                        {selectedLeader.phone}
                      </a>
                    </p>
                  )}
                  {selectedLeader.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="size-4 text-[#d71920]" />
                      <a
                        href={`mailto:${selectedLeader.email}`}
                        className="font-semibold text-[#0747a6] hover:underline"
                      >
                        {selectedLeader.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>

              {selectedLeader.modalSections.map((sec, sIdx) => (
                <div key={`${sec.heading}-${sIdx}`} className="space-y-2">
                  <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6]">
                    {sec.heading}
                  </h4>
                  {sec.intro && (
                    <p className="text-sm font-medium text-slate-700">{sec.intro}</p>
                  )}
                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.closing && (
                    <p className="text-sm font-semibold text-[#0747a6] bg-[#fffdf6] border-l-4 border-[#ffcb05] rounded-r-lg px-3.5 py-2.5 mt-2">
                      {sec.closing}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg bg-[#0747a6] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                {copy.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
