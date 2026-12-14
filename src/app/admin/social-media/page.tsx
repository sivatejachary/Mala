"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Pin,
  Plus,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  FacebookIcon,
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/sites/malamahanadu/SocialIcons";
import { useLocale } from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";
import type {
  SocialAccountRecord,
  SocialConnectionStatus,
  SocialMediaType,
  SocialPlatform,
  SocialPostRecord,
  SocialSyncLogRecord,
} from "@/types/malamahanadu";

const PLATFORM_META: Record<
  SocialPlatform,
  {
    name: string;
    nameTe: string;
    color: string;
    envHint: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  instagram: {
    name: "Instagram",
    nameTe: "ఇన్‌స్టాగ్రామ్",
    color: "#E4405F",
    envHint: "IG_USER_ID + META_PAGE_ACCESS_TOKEN (or IG_ACCESS_TOKEN)",
    icon: InstagramIcon,
  },
  facebook: {
    name: "Facebook",
    nameTe: "ఫేస్‌బుక్",
    color: "#1877F2",
    envHint: "META_PAGE_ACCESS_TOKEN + META_FB_PAGE_ID",
    icon: FacebookIcon,
  },
  youtube: {
    name: "YouTube",
    nameTe: "యూట్యూబ్",
    color: "#FF0000",
    envHint: "Free RSS active (set YOUTUBE_API_KEY for Data API v3 Shorts/metadata)",
    icon: YoutubeIcon,
  },
  twitter: {
    name: "X (Twitter)",
    nameTe: "ఎక్స్ (X)",
    color: "#111827",
    envHint: "Free syndication/oEmbed active (optional X_BEARER_TOKEN)",
    icon: XTwitterIcon,
  },
};

function getStatusBadge(status: SocialConnectionStatus, locale: "te" | "en") {
  const map: Record<SocialConnectionStatus, { label: string; cls: string }> = {
    connected: {
      label: locale === "en" ? "Connected" : "కనెక్ట్ అయింది",
      cls: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
    public_rss: {
      label: locale === "en" ? "Public RSS Active" : "పబ్లిక్ RSS సిద్ధం",
      cls: "bg-blue-100 text-blue-800 border-blue-200",
    },
    embed_only: {
      label: locale === "en" ? "Embeds / Manual URLs" : "ఎంబెడ్ / మాన్యువల్ లింక్",
      cls: "bg-slate-100 text-slate-700 border-slate-200",
    },
    needs_credentials: {
      label: locale === "en" ? "Needs API Credentials" : "API వివరాలు అవసరం",
      cls: "bg-amber-100 text-amber-800 border-amber-200",
    },
    rate_limited: {
      label: locale === "en" ? "Rate Limited (Cached)" : "తాత్కాలిక పరిమితి",
      cls: "bg-amber-100 text-amber-800 border-amber-200",
    },
    disabled: {
      label: locale === "en" ? "Disabled" : "నిలిపివేయబడింది",
      cls: "bg-slate-200 text-slate-600 border-slate-300",
    },
    error: {
      label: locale === "en" ? "Sync Error" : "సింక్ లోపం",
      cls: "bg-red-100 text-red-700 border-red-200",
    },
  };
  return map[status] ?? map.embed_only;
}

export default function AdminSocialMediaPage() {
  const locale = useLocale();
  const [accounts, setAccounts] = useState<SocialAccountRecord[]>([]);
  const [posts, setPosts] = useState<SocialPostRecord[]>([]);
  const [logs, setLogs] = useState<SocialSyncLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncingPlatform, setSyncingPlatform] = useState<string | null>(null);
  const [platformFilter, setPlatformFilter] = useState<"all" | SocialPlatform>("all");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const [manualUrl, setManualUrl] = useState("");
  const [manualCaption, setManualCaption] = useState("");
  const [manualThumbUrl, setManualThumbUrl] = useState("");
  const [manualMediaType, setManualMediaType] = useState<"" | SocialMediaType>("");
  const [manualFeatured, setManualFeatured] = useState(false);
  const [manualPinned, setManualPinned] = useState(false);
  const [addingManual, setAddingManual] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/social-media", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load social media state");
        return res.json() as Promise<{
          accounts: SocialAccountRecord[];
          posts: SocialPostRecord[];
          logs: SocialSyncLogRecord[];
        }>;
      })
      .then((data) => {
        if (!active) return;
        setAccounts(data.accounts ?? []);
        setPosts(data.posts ?? []);
        setLogs(data.logs ?? []);
      })
      .catch(() => {
        if (!active) return;
        setFeedback({
          type: "err",
          msg:
            locale === "en"
              ? "Could not load social media management data."
              : "సోషల్ మీడియా సమాచారం లోడ్ కాలేదు.",
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [locale]);

  const handleSync = async (platform: "all" | SocialPlatform) => {
    setSyncingPlatform(platform);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/social-media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_now", platform }),
      });
      const data = (await res.json()) as {
        accounts?: SocialAccountRecord[];
        posts?: SocialPostRecord[];
        logs?: SocialSyncLogRecord[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Sync failed");
      if (data.accounts) setAccounts(data.accounts);
      if (data.posts) setPosts(data.posts);
      if (data.logs) setLogs(data.logs);
      setFeedback({
        type: "ok",
        msg:
          locale === "en"
            ? `Synchronization finished (${platform === "all" ? "all platforms" : platform}).`
            : "సోషల్ మీడియా సింక్ పూర్తయింది.",
      });
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Sync failed",
      });
    } finally {
      setSyncingPlatform(null);
    }
  };

  const handleTogglePlatform = async (platform: SocialPlatform, enabled: boolean) => {
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/social-media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_platform", platform, enabled }),
      });
      const data = (await res.json()) as {
        accounts?: SocialAccountRecord[];
        posts?: SocialPostRecord[];
        logs?: SocialSyncLogRecord[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Update failed");
      if (data.accounts) setAccounts(data.accounts);
      if (data.posts) setPosts(data.posts);
      if (data.logs) setLogs(data.logs);
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Could not toggle platform",
      });
    }
  };

  const handleAddManualPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualUrl.trim()) return;
    setAddingManual(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/social-media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_manual_post",
          url: manualUrl.trim(),
          caption: manualCaption.trim(),
          thumbnailUrl: manualThumbUrl.trim(),
          mediaType: manualMediaType || undefined,
          isFeatured: manualFeatured,
          isPinned: manualPinned,
        }),
      });
      const data = (await res.json()) as {
        accounts?: SocialAccountRecord[];
        posts?: SocialPostRecord[];
        logs?: SocialSyncLogRecord[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Failed to add URL");
      if (data.accounts) setAccounts(data.accounts);
      if (data.posts) setPosts(data.posts);
      if (data.logs) setLogs(data.logs);
      setManualUrl("");
      setManualCaption("");
      setManualThumbUrl("");
      setManualMediaType("");
      setManualFeatured(false);
      setManualPinned(false);
      setFeedback({
        type: "ok",
        msg:
          locale === "en"
            ? "Social post URL added and saved to PostgreSQL."
            : "సోషల్ పోస్ట్ లింక్ విజయవంతంగా జోడించబడింది.",
      });
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to add post URL",
      });
    } finally {
      setAddingManual(false);
    }
  };

  const handlePatchPost = async (
    id: string,
    patch: { isVisible?: boolean; isFeatured?: boolean; isPinned?: boolean },
  ) => {
    try {
      const res = await fetch(`/api/admin/social-media/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { post?: SocialPostRecord; error?: string };
      if (!res.ok || !data.post) throw new Error(data.error || "Update failed");
      setPosts((prev) => prev.map((p) => (p.id === id ? data.post! : p)));
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to update post",
      });
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/social-media/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setFeedback({
        type: "err",
        msg: err instanceof Error ? err.message : "Failed to delete post",
      });
    }
  };

  const visibleFilteredPosts =
    platformFilter === "all"
      ? posts
      : posts.filter((p) => p.platform === platformFilter);

  return (
    <AdminShell
      title={locale === "en" ? "Social Media Integration" : "సోషల్ మీడియా నిర్వహణ"}
      subtitle={
        locale === "en"
          ? "Official accounts status, automatic 15-minute sync, manual URL embeds & post moderation"
          : "అధికారిక సోషల్ ఖాతాల స్థితి, ఆటో-సింక్ (15 నిమి.), మాన్యువల్ పోస్ట్ లింక్‌లు & నియంత్రణ"
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-[#0747a6]">
              {locale === "en"
                ? "Automatic Synchronization Active (Every 15 Minutes)"
                : "ప్రతి 15 నిమిషాలకు ఆటోమేటిక్ సింక్ (Background & On-demand)"}
            </p>
            <p className="text-xs text-slate-600">
              {locale === "en"
                ? "API secrets remain server-side only. Existing posts are preserved during rate limits or temporary outages."
                : "API కీలు సర్వర్‌లో సురక్షితంగా ఉంటాయి. తాత్కాలిక API లోపాలు ఉన్నప్పుడు పాత పోస్టులు తొలగించబడవు."}
            </p>
          </div>
          <button
            type="button"
            disabled={syncingPlatform !== null}
            onClick={() => void handleSync("all")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0747a6] px-4 py-2 text-xs font-bold text-white hover:bg-[#018141] disabled:opacity-60 cursor-pointer transition-colors"
          >
            <RefreshCw className={cn("size-4", syncingPlatform === "all" && "animate-spin")} />
            <span>
              {syncingPlatform === "all"
                ? locale === "en"
                  ? "Syncing..."
                  : "సింక్ అవుతోంది..."
                : locale === "en"
                  ? "Sync Now (All Platforms)"
                  : "అన్నింటినీ ఇప్పుడే సింక్ చేయండి"}
            </span>
          </button>
        </div>

        {feedback && (
          <div
            className={cn(
              "rounded-xl border px-4 py-3 text-xs font-semibold flex items-center gap-2",
              feedback.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700",
            )}
          >
            {feedback.type === "ok" ? (
              <CheckCircle2 className="size-4 shrink-0" />
            ) : (
              <AlertCircle className="size-4 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        {/* Official Accounts Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map((acc) => {
            const meta = PLATFORM_META[acc.platform];
            const Icon = meta.icon;
            const badge = getStatusBadge(acc.connectionStatus, locale);
            return (
              <div
                key={acc.platform}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="size-10 rounded-lg text-white inline-flex items-center justify-center shrink-0"
                        style={{ backgroundColor: meta.color }}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-[#1a232c] truncate">
                          {locale === "en" ? meta.name : meta.nameTe} ({acc.handle})
                        </h2>
                        <a
                          href={acc.profileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0747a6] hover:underline truncate max-w-full"
                        >
                          <span className="truncate">{acc.profileUrl}</span>
                          <ExternalLink className="size-3 shrink-0" />
                        </a>
                      </div>
                    </div>
                    <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold", badge.cls)}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 bg-slate-50 rounded-lg p-2.5">
                    <div>
                      <span className="font-bold text-slate-800 block">
                        {locale === "en" ? "Active Posts" : "మొత్తం పోస్టులు"}
                      </span>
                      <span>{acc.postCount}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block">
                        {locale === "en" ? "Last Sync" : "చివరి సింక్"}
                      </span>
                      <span>
                        {acc.lastSyncAt
                          ? new Date(acc.lastSyncAt).toLocaleString()
                          : locale === "en"
                            ? "Pending"
                            : "ఇంకా లేదు"}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500">
                    <strong className="text-slate-700">
                      {locale === "en" ? "API Status:" : "API స్థితి:"}{" "}
                    </strong>
                    {acc.apiConfigured
                      ? locale === "en"
                        ? "Server credentials configured"
                        : "సర్వర్ API కీ సిద్ధంగా ఉంది"
                      : meta.envHint}
                  </p>

                  {acc.lastError && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2.5 py-1.5">
                      {acc.lastError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acc.enabled}
                      onChange={(e) =>
                        void handleTogglePlatform(acc.platform, e.target.checked)
                      }
                      className="accent-[#0747a6]"
                    />
                    <span>{acc.enabled ? (locale === "en" ? "Enabled" : "చైతన్యంలో") : (locale === "en" ? "Disabled" : "నిలిపివేయబడింది")}</span>
                  </label>
                  <button
                    type="button"
                    disabled={!acc.enabled || syncingPlatform !== null}
                    onClick={() => void handleSync(acc.platform)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#0747a6] px-3 py-1 text-xs font-bold text-[#0747a6] hover:bg-[#0747a6] hover:text-white disabled:opacity-50 cursor-pointer transition-colors"
                  >
                    <RefreshCw className={cn("size-3.5", syncingPlatform === acc.platform && "animate-spin")} />
                    <span>{locale === "en" ? "Sync Now" : "సింక్"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Manual Post URL Submission */}
        <form
          onSubmit={handleAddManualPost}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
        >
          <div>
            <h2 className="text-base font-bold text-[#0747a6] flex items-center gap-2">
              <Plus className="size-4" />
              <span>
                {locale === "en"
                  ? "Add Individual Social Post / Video / Reel URL"
                  : "ప్రత్యేక సోషల్ మీడియా పోస్ట్ / వీడియో / రీల్ లింక్ జోడించండి"}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {locale === "en"
                ? "Paste a verified Instagram (/p/ or /reel/), Facebook, YouTube, or X status URL."
                : "Instagram (/p/ లేదా /reel/), Facebook, YouTube లేదా X పోస్ట్ URL ను మాత్రమే నమోదు చేయండి."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="url"
              required
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              placeholder="https://www.instagram.com/reel/... or https://www.youtube.com/watch?v=..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#0747a6] focus:outline-none"
            />
            <select
              value={manualMediaType}
              onChange={(e) =>
                setManualMediaType(e.target.value as "" | SocialMediaType)
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#0747a6] focus:outline-none"
            >
              <option value="">
                {locale === "en" ? "Auto-detect Media Type" : "మీడియా రకం (ఆటో)"}
              </option>
              <option value="image">Photo / Image</option>
              <option value="carousel">Photo Carousel</option>
              <option value="video">Video</option>
              <option value="reel">Reel</option>
              <option value="short">YouTube Short</option>
              <option value="text">Text / Announcement</option>
            </select>
            <input
              type="text"
              value={manualCaption}
              onChange={(e) => setManualCaption(e.target.value)}
              placeholder={
                locale === "en"
                  ? "Optional caption override (fetched via oEmbed when empty)"
                  : "క్యాప్షన్ (ఖాళీగా ఉంచితే YouTube/X నుండి ఆటోమేటిక్‌గా సేకరించబడుతుంది)"
              }
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#0747a6] focus:outline-none md:col-span-2"
            />
            <input
              type="url"
              value={manualThumbUrl}
              onChange={(e) => setManualThumbUrl(e.target.value)}
              placeholder="Optional HTTPS thumbnail URL (auto-filled for YouTube)"
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#0747a6] focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={manualPinned}
                  onChange={(e) => setManualPinned(e.target.checked)}
                  className="accent-[#0747a6]"
                />
                <span>{locale === "en" ? "Pin to Top" : "టాప్‌లో పిన్ చేయండి"}</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={manualFeatured}
                  onChange={(e) => setManualFeatured(e.target.checked)}
                  className="accent-[#0747a6]"
                />
                <span>{locale === "en" ? "Featured" : "ఫీచర్ చేయండి"}</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={addingManual}
            className="inline-flex items-center gap-2 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white hover:bg-[#0747a6] disabled:opacity-60 cursor-pointer transition-colors"
          >
            <Plus className="size-4" />
            <span>
              {addingManual
                ? locale === "en"
                  ? "Adding..."
                  : "జోడించబడుతోంది..."
                : locale === "en"
                  ? "Add Social Post URL"
                  : "పోస్ట్ లింక్ జోడించండి"}
            </span>
          </button>
        </form>

        {/* Moderation List */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#0747a6]">
              {locale === "en"
                ? `Managed Social Posts (${visibleFilteredPosts.length})`
                : `నిర్వహించబడే పోస్టులు (${visibleFilteredPosts.length})`}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "instagram", "facebook", "youtube", "twitter"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatformFilter(p)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-bold cursor-pointer",
                    platformFilter === p
                      ? "bg-[#0747a6] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200",
                  )}
                >
                  {p === "all"
                    ? locale === "en"
                      ? "All"
                      : "అన్నీ"
                    : PLATFORM_META[p].name}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-xs text-slate-500 py-4">Loading...</p>
          ) : visibleFilteredPosts.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600">
              {locale === "en"
                ? "No posts have been synced or added yet. Posts will appear here automatically once published and synced or added manually above."
                : "ఇంకా పోస్టులు లేవు. అధికారిక ఖాతాల్లో అప్‌లోడ్ చేసిన తర్వాత లేదా పైన మాన్యువల్ URL జోడించినప్పుడు ఇక్కడ కనిపిస్తాయి."}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleFilteredPosts.map((post) => {
                const meta = PLATFORM_META[post.platform];
                const Icon = meta.icon;
                return (
                  <div
                    key={post.id}
                    className={cn(
                      "rounded-lg border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                      post.isVisible ? "border-slate-200 bg-white" : "border-slate-200 bg-slate-100/80 opacity-75",
                    )}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {post.thumbnailUrl ? (
                        <Image
                          src={post.thumbnailUrl}
                          alt={post.caption || post.authorName}
                          width={80}
                          height={56}
                          className="w-20 h-14 rounded object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <span
                          className="size-12 rounded-lg text-white inline-flex items-center justify-center shrink-0"
                          style={{ backgroundColor: meta.color }}
                        >
                          <Icon className="size-5" />
                        </span>
                      )}
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span className="font-bold text-[#0747a6] uppercase">{meta.name}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
                            {post.mediaType}
                          </span>
                          <span className="rounded bg-blue-50 px-1.5 py-0.5 font-semibold text-blue-700">
                            {post.sourceKind === "manual_url" ? "Manual" : "Auto-Synced"}
                          </span>
                          {post.isPinned && (
                            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-800">
                              Pinned
                            </span>
                          )}
                          {post.isFeatured && (
                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-800">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-slate-900 line-clamp-2">
                          {post.caption || post.originalPostUrl}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {new Date(post.publishedAt).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          void handlePatchPost(post.id, { isVisible: !post.isVisible })
                        }
                        title={post.isVisible ? "Hide post" : "Show post"}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-50 cursor-pointer"
                      >
                        {post.isVisible ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                        <span>{post.isVisible ? "Shown" : "Hidden"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void handlePatchPost(post.id, { isPinned: !post.isPinned })
                        }
                        className={cn(
                          "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer",
                          post.isPinned
                            ? "border-amber-300 bg-amber-50 text-amber-800"
                            : "border-slate-200 hover:bg-slate-50",
                        )}
                      >
                        <Pin className="size-3.5" />
                        <span>{post.isPinned ? "Unpin" : "Pin"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void handlePatchPost(post.id, { isFeatured: !post.isFeatured })
                        }
                        className={cn(
                          "inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer",
                          post.isFeatured
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                            : "border-slate-200 hover:bg-slate-50",
                        )}
                      >
                        <Star className="size-3.5" />
                        <span>{post.isFeatured ? "Featured" : "Feature"}</span>
                      </button>
                      <a
                        href={post.originalPostUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-[#0747a6] hover:bg-blue-50"
                      >
                        <ExternalLink className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleDeletePost(post.id)}
                        className="inline-flex items-center gap-1 rounded border border-red-200 px-2 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sync Logs */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-[#0747a6]">
            {locale === "en" ? "Recent Synchronization Logs" : "ఇటీవలి సింక్ లాగ్స్"}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600">
                  <th className="py-2 pr-3">Platform</th>
                  <th className="py-2 pr-3">Trigger</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Fetched</th>
                  <th className="py-2 pr-3">Upserted</th>
                  <th className="py-2 pr-3">Removed</th>
                  <th className="py-2 pr-3">Duration</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody>
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-4 text-center text-slate-500">
                      No synchronization runs recorded yet.
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => (
                    <tr key={log.id} className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-semibold uppercase">{log.platform}</td>
                      <td className="py-2 pr-3">{log.triggerType}</td>
                      <td className="py-2 pr-3 font-bold">{log.status}</td>
                      <td className="py-2 pr-3">{log.fetchedCount}</td>
                      <td className="py-2 pr-3">{log.upsertedCount}</td>
                      <td className="py-2 pr-3">{log.removedCount}</td>
                      <td className="py-2 pr-3">{log.durationMs}ms</td>
                      <td className="py-2 text-slate-600 max-w-md truncate">
                        {log.errorMessage || "OK"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
