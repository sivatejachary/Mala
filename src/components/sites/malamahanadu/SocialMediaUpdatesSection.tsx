"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, RefreshCw } from "lucide-react";
import {
  SocialPostCard,
  SOCIAL_PLATFORM_UI,
} from "@/components/sites/malamahanadu/SocialPostCard";
import { SocialMediaModal } from "@/components/sites/malamahanadu/SocialMediaModal";
import type {
  PortalLocale,
  SocialAccountRecord,
  SocialPlatform,
  SocialPostRecord,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

type PublicAccountSummary = Pick<
  SocialAccountRecord,
  | "platform"
  | "profileName"
  | "handle"
  | "profileUrl"
  | "enabled"
  | "connectionStatus"
  | "lastSyncAt"
  | "postCount"
>;

const PLATFORM_TABS: { id: "all" | SocialPlatform; labelEn: string; labelTe: string }[] = [
  { id: "all", labelEn: "All Updates", labelTe: "అన్ని అప్‌డేట్లు" },
  { id: "facebook", labelEn: "Facebook", labelTe: "ఫేస్‌బుక్" },
  { id: "instagram", labelEn: "Instagram", labelTe: "ఇన్‌స్టాగ్రామ్" },
  { id: "youtube", labelEn: "YouTube", labelTe: "యూట్యూబ్" },
  { id: "twitter", labelEn: "X", labelTe: "ఎక్స్ (X)" },
];

export function SocialMediaUpdatesSection({ locale }: { locale: PortalLocale }) {
  const [activeTab, setActiveTab] = useState<"all" | SocialPlatform>("all");
  const [accounts, setAccounts] = useState<PublicAccountSummary[]>([]);
  const [posts, setPosts] = useState<SocialPostRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalPost, setModalPost] = useState<SocialPostRecord | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch(`/api/social-media?platform=${activeTab}&limit=6`, {
      signal: controller.signal,
    })
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{
              accounts: PublicAccountSummary[];
              posts: SocialPostRecord[];
            }>)
          : null,
      )
      .then((data) => {
        if (!active || !data) return;
        setAccounts(data.accounts ?? []);
        setPosts(data.posts ?? []);
      })
      .catch(() => {
        // Keep clean state if fetch aborted or temporarily unavailable
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [activeTab]);

  const activeAccount =
    activeTab !== "all"
      ? accounts.find((a) => a.platform === activeTab) ?? null
      : null;

  return (
    <section
      id="social-media-updates"
      className="mx-auto max-w-[1240px] px-4 py-8"
      aria-labelledby="social-updates-heading"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center rounded-full bg-[#e5f0ff] px-3 py-1 text-[11px] font-bold text-[#0747a6]">
              {locale === "en"
                ? "Official Channels • Live Sync"
                : "అధికారిక సోషల్ మీడియా వేదికలు"}
            </span>
            <h2
              id="social-updates-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]"
            >
              {locale === "en" ? "Social Media Updates" : "సోషల్ మీడియా అప్‌డేట్లు"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {locale === "en"
                ? "Real updates from Mala Mahanadu official Instagram, Facebook, YouTube & X accounts."
                : "మాల మహానాడు అధికారిక Instagram, Facebook, YouTube & X ఖాతాల నుండి ప్రత్యక్ష అప్‌డేట్లు."}
            </p>
          </div>

          <Link
            href="/social-media"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg bg-[#0747a6] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#018141] transition-colors shrink-0"
          >
            <span>
              {locale === "en" ? "View All Updates" : "అన్ని అప్‌డేట్లు చూడండి"}
            </span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Exact Platform Tabs: All Updates | Facebook | Instagram | YouTube | X */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={
              locale === "en" ? "Filter social updates" : "సోషల్ అప్‌డేట్లను వడపోయండి"
            }
            className="flex flex-wrap gap-2"
          >
            {PLATFORM_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              const Icon =
                tab.id !== "all" ? SOCIAL_PLATFORM_UI[tab.id].icon : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    if (tab.id === activeTab) return;
                    setLoading(true);
                    setActiveTab(tab.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer border",
                    isSelected
                      ? "bg-[#0747a6] text-white border-[#0747a6]"
                      : "bg-[#f4f6f9] text-[#1a232c] border-slate-200 hover:border-[#0747a6] hover:text-[#0747a6]",
                  )}
                >
                  {Icon && <Icon className="size-3.5" />}
                  <span>{locale === "en" ? tab.labelEn : tab.labelTe}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feed Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-72 rounded-xl border border-slate-200 bg-slate-50 animate-pulse"
              />
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post) => (
              <SocialPostCard
                key={post.id}
                post={post}
                locale={locale}
                onOpenPreview={setModalPost}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-[#fffdf6] p-6 sm:p-8 text-center space-y-4">
            <div className="inline-flex size-11 items-center justify-center rounded-full bg-[#e5f0ff] text-[#0747a6]">
              <RefreshCw className="size-5" />
            </div>
            <div className="space-y-1 max-w-lg mx-auto">
              <h3 className="text-base font-bold text-[#1a232c]">
                {locale === "en"
                  ? activeAccount
                    ? `No Published Content Synced on ${SOCIAL_PLATFORM_UI[activeAccount.platform].nameEn} Yet`
                    : "No Published Social Posts Synced Yet"
                  : activeAccount
                    ? `${SOCIAL_PLATFORM_UI[activeAccount.platform].nameTe} (${activeAccount.handle}) లో ఇంకా కంటెంట్ లేదు`
                    : "సోషల్ మీడియా ఖాతాలలో ఇంకా పోస్టులు అప్‌లోడ్ కాలేదు"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {locale === "en"
                  ? "We display only genuine posts from our verified accounts. Once photos, videos, Shorts or posts are published or connected via Admin, they synchronize automatically every 15 minutes."
                  : "మేము అధికారిక ఖాతాలలోని నిజమైన కంటెంట్‌ను మాత్రమే చూపుతాము. ఫోటోలు, వీడియోలు లేదా షార్ట్స్ అప్‌లోడ్ చేసిన తర్వాత ప్రతి 15 నిమిషాలకు ఆటోమేటిక్‌గా ఇక్కడ కనిపిస్తాయి."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {(accounts.length > 0
                ? accounts
                : [
                    {
                      platform: "instagram" as const,
                      handle: "@malamahanadu_org",
                      profileUrl: "https://www.instagram.com/malamahanadu_org/",
                    },
                    {
                      platform: "facebook" as const,
                      handle: "@malamahanadu.org",
                      profileUrl: "https://www.facebook.com/malamahanadu.org",
                    },
                    {
                      platform: "youtube" as const,
                      handle: "@Malamahanadu-l5d",
                      profileUrl: "https://www.youtube.com/@Malamahanadu-l5d",
                    },
                    {
                      platform: "twitter" as const,
                      handle: "@malamahanadu5",
                      profileUrl: "https://x.com/malamahanadu5",
                    },
                  ]
              ).map((acc) => {
                const uiMeta = SOCIAL_PLATFORM_UI[acc.platform];
                const Icon = uiMeta.icon;
                return (
                  <a
                    key={acc.platform}
                    href={acc.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#1a232c] hover:border-[#0747a6] hover:text-[#0747a6] transition-colors"
                  >
                    <Icon className="size-3.5" />
                    <span>{acc.handle}</span>
                    <ExternalLink className="size-3 text-slate-400" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <SocialMediaModal
        post={modalPost}
        locale={locale}
        onClose={() => setModalPost(null)}
      />
    </section>
  );
}
