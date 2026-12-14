"use client";

import React, { useEffect, useState } from "react";
import {
  ExternalLink,
  RefreshCw,
  Search,
} from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import {
  SocialPostCard,
  SOCIAL_PLATFORM_UI,
} from "@/components/sites/malamahanadu/SocialPostCard";
import { SocialMediaModal } from "@/components/sites/malamahanadu/SocialMediaModal";
import { useLocale } from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";
import type {
  SocialAccountRecord,
  SocialPlatform,
  SocialPostRecord,
} from "@/types/malamahanadu";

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

const PAGE_LIMIT = 9;

export default function SocialMediaPage() {
  const locale = useLocale();
  const [platform, setPlatform] = useState<"all" | SocialPlatform>("all");
  const [mediaGroup, setMediaGroup] = useState<"all" | "photo" | "video" | "text">("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [accounts, setAccounts] = useState<PublicAccountSummary[]>([]);
  const [posts, setPosts] = useState<SocialPostRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [modalPost, setModalPost] = useState<SocialPostRecord | null>(null);

  useEffect(() => {
    const next = searchInput.trim();
    const t = window.setTimeout(() => {
      setDebouncedSearch((prev) => {
        if (prev === next) return prev;
        setLoading(true);
        return next;
      });
    }, 300);
    return () => window.clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const params = new URLSearchParams({
      platform,
      media: mediaGroup,
      limit: String(PAGE_LIMIT),
      offset: "0",
    });
    if (debouncedSearch) params.set("q", debouncedSearch);

    fetch(`/api/social-media?${params.toString()}`, {
      signal: controller.signal,
    })
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{
              accounts: PublicAccountSummary[];
              posts: SocialPostRecord[];
              total: number;
              hasMore: boolean;
            }>)
          : null,
      )
      .then((data) => {
        if (!active || !data) return;
        setAccounts(data.accounts ?? []);
        setTotal(data.total ?? 0);
        setHasMore(Boolean(data.hasMore));
        setPosts(data.posts ?? []);
      })
      .catch(() => {
        // ignore abort cleanly
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [platform, mediaGroup, debouncedSearch]);

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      const params = new URLSearchParams({
        platform,
        media: mediaGroup,
        limit: String(PAGE_LIMIT),
        offset: String(posts.length),
      });
      if (debouncedSearch) params.set("q", debouncedSearch);
      const res = await fetch(`/api/social-media?${params.toString()}`);
      if (!res.ok) return;
      const data = (await res.json()) as {
        accounts: PublicAccountSummary[];
        posts: SocialPostRecord[];
        total: number;
        hasMore: boolean;
      };
      setAccounts(data.accounts ?? []);
      setTotal(data.total ?? 0);
      setHasMore(Boolean(data.hasMore));
      setPosts((prev) => [...prev, ...(data.posts ?? [])]);
    } finally {
      setLoadingMore(false);
    }
  };

  const platformButtons: { id: "all" | SocialPlatform; label: string }[] = [
    { id: "all", label: locale === "en" ? "All Updates" : "అన్ని అప్‌డేట్లు" },
    { id: "facebook", label: locale === "en" ? "Facebook" : "ఫేస్‌బుక్" },
    { id: "instagram", label: locale === "en" ? "Instagram" : "ఇన్‌స్టాగ్రామ్" },
    { id: "youtube", label: locale === "en" ? "YouTube" : "యూట్యూబ్" },
    { id: "twitter", label: locale === "en" ? "X (Twitter)" : "ఎక్స్ (X)" },
  ];

  const mediaButtons: { id: "all" | "photo" | "video" | "text"; label: string }[] = [
    { id: "all", label: locale === "en" ? "All Media" : "అన్నీ" },
    { id: "photo", label: locale === "en" ? "Photos & Albums" : "ఫోటోలు & ఆల్బమ్‌లు" },
    { id: "video", label: locale === "en" ? "Videos, Reels & Shorts" : "వీడియోలు & షార్ట్స్" },
    { id: "text", label: locale === "en" ? "Text & Announcements" : "వచన ప్రకటనలు" },
  ];

  return (
    <SiteShell>
      <PageBanner
        title={locale === "en" ? "Social Media Updates" : "సోషల్ మీడియా అప్‌డేట్లు"}
        subtitle={
          locale === "en"
            ? "Verified updates synchronized from official Mala Mahanadu Instagram, Facebook, YouTube & X accounts."
            : "మాల మహానాడు అధికారిక Instagram, Facebook, YouTube & X ఖాతాల నుండి ప్రత్యక్షంగా సమకాలీకరించిన అప్‌డేట్లు."
        }
        breadcrumb={locale === "en" ? "Social Media" : "సోషల్ మీడియా"}
        badge={locale === "en" ? "Official Channels" : "అధికారిక వేదికలు"}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-8">
        {/* Official Channels Bar */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(accounts.length > 0
            ? accounts
            : [
                {
                  platform: "instagram" as const,
                  profileName: "Mala Mahanadu",
                  handle: "@malamahanadu_org",
                  profileUrl: "https://www.instagram.com/malamahanadu_org/",
                  postCount: 0,
                },
                {
                  platform: "facebook" as const,
                  profileName: "Malamahanadu.org",
                  handle: "@malamahanadu.org",
                  profileUrl: "https://www.facebook.com/malamahanadu.org",
                  postCount: 0,
                },
                {
                  platform: "youtube" as const,
                  profileName: "Mala Mahanadu",
                  handle: "@Malamahanadu-l5d",
                  profileUrl: "https://www.youtube.com/@Malamahanadu-l5d",
                  postCount: 0,
                },
                {
                  platform: "twitter" as const,
                  profileName: "MALA MAHANADU",
                  handle: "@malamahanadu5",
                  profileUrl: "https://x.com/malamahanadu5",
                  postCount: 0,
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
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-[#0747a6] hover:shadow-sm transition-all flex items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="size-9 rounded-full text-white inline-flex items-center justify-center shrink-0"
                    style={{ backgroundColor: uiMeta.color }}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1a232c] truncate">
                      {locale === "en" ? uiMeta.nameEn : uiMeta.nameTe}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{acc.handle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                    {acc.postCount}
                  </span>
                  <ExternalLink className="size-3.5 text-[#0747a6]" />
                </div>
              </a>
            );
          })}
        </section>

        {/* Filter & Search Bar */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  locale === "en"
                    ? "Search captions, events or announcements..."
                    : "క్యాప్షన్లు, సభలు లేదా ప్రకటనలలో శోధించండి..."
                }
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2 text-xs sm:text-sm focus:border-[#0747a6] focus:outline-none"
              />
            </div>
            <p className="text-xs font-semibold text-slate-600 shrink-0">
              {locale === "en"
                ? `Showing ${posts.length} of ${total} updates`
                : `${total} అప్‌డేట్లలో ${posts.length} చూపబడుతున్నాయి`}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {platformButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  if (btn.id === platform) return;
                  setLoading(true);
                  setPlatform(btn.id);
                }}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-bold border transition-colors cursor-pointer",
                  platform === btn.id
                    ? "bg-[#0747a6] text-white border-[#0747a6]"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0747a6] hover:text-[#0747a6]",
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            {mediaButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  if (btn.id === mediaGroup) return;
                  setLoading(true);
                  setMediaGroup(btn.id);
                }}
                className={cn(
                  "rounded-md px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer",
                  mediaGroup === btn.id
                    ? "bg-[#018141] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-[#e5f0ff] hover:text-[#0747a6]",
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </section>

        {/* Grid Feed */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-72 rounded-xl border border-slate-200 bg-slate-50 animate-pulse"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
            <RefreshCw className="size-8 text-[#0747a6] mx-auto" />
            <h2 className="text-lg font-bold text-[#1a232c]">
              {locale === "en"
                ? "No Matching Social Updates Available Yet"
                : "ప్రస్తుతం ఈ విభాగంలో సోషల్ పోస్టులు లేవు"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              {locale === "en"
                ? "Only real posts published on official Mala Mahanadu platforms are shown here. Check back soon or follow our official profiles above."
                : "అధికారిక మాల మహానాడు ఖాతాలలో నిజమైన కంటెంట్ పోస్ట్ చేయబడిన వెంటనే ఇక్కడ ప్రదర్శించబడుతుంది."}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <SocialPostCard
                  key={post.id}
                  post={post}
                  locale={locale}
                  onOpenPreview={setModalPost}
                />
              ))}
            </div>

            {hasMore && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  disabled={loadingMore}
                  onClick={() => void handleLoadMore()}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0747a6] bg-white px-6 py-2.5 text-sm font-bold text-[#0747a6] hover:bg-[#0747a6] hover:text-white disabled:opacity-60 cursor-pointer transition-colors"
                >
                  {loadingMore
                    ? locale === "en"
                      ? "Loading..."
                      : "లోడ్ అవుతోంది..."
                    : locale === "en"
                      ? "Load More Updates"
                      : "మరిన్ని అప్‌డేట్లు లోడ్ చేయండి"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <SocialMediaModal
        post={modalPost}
        locale={locale}
        onClose={() => setModalPost(null)}
      />
    </SiteShell>
  );
}
