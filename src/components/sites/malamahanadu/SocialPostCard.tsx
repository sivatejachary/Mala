"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  ExternalLink,
  Film,
  Images,
  MessageSquareText,
  Pin,
  Play,
  Share2,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/sites/malamahanadu/SocialIcons";
import type { PortalLocale, SocialPlatform, SocialPostRecord } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

export const SOCIAL_PLATFORM_UI: Record<
  SocialPlatform,
  {
    nameEn: string;
    nameTe: string;
    color: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  facebook: {
    nameEn: "Facebook",
    nameTe: "ఫేస్‌బుక్",
    color: "#1877F2",
    icon: FacebookIcon,
  },
  instagram: {
    nameEn: "Instagram",
    nameTe: "ఇన్‌స్టాగ్రామ్",
    color: "#E4405F",
    icon: InstagramIcon,
  },
  youtube: {
    nameEn: "YouTube",
    nameTe: "యూట్యూబ్",
    color: "#FF0000",
    icon: YoutubeIcon,
  },
  twitter: {
    nameEn: "X (Twitter)",
    nameTe: "ఎక్స్ (X)",
    color: "#111827",
    icon: XTwitterIcon,
  },
};

export function formatSocialDate(isoDate: string, locale: PortalLocale): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return isoDate;
  return new Intl.DateTimeFormat(locale === "en" ? "en-IN" : "te-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(parsed));
}

export function SocialPostCard({
  post,
  locale,
  onOpenPreview,
}: {
  post: SocialPostRecord;
  locale: PortalLocale;
  onOpenPreview: (post: SocialPostRecord) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const meta = SOCIAL_PLATFORM_UI[post.platform];
  const PlatformIcon = meta.icon;
  const previewThumb = post.thumbnailUrl || post.mediaUrls[0] || "";
  const isVideoLike =
    post.mediaType === "video" ||
    post.mediaType === "reel" ||
    post.mediaType === "short";
  const hasMultipleImages = post.mediaUrls.length > 1;
  const longCaption = post.caption.length > 140;

  const mediaBadgeLabel =
    post.mediaType === "short"
      ? locale === "en"
        ? "Short"
        : "షార్ట్"
      : post.mediaType === "reel"
        ? locale === "en"
          ? "Reel"
          : "రీల్"
        : post.mediaType === "video"
          ? locale === "en"
            ? "Video"
            : "వీడియో"
          : post.mediaType === "carousel" || hasMultipleImages
            ? `${post.mediaUrls.length} ${locale === "en" ? "Photos" : "ఫోటోలు"}`
            : "";

  const handleShare = async () => {
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: post.authorName,
          text: post.caption.slice(0, 120) || post.authorName,
          url: post.originalPostUrl,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(post.originalPostUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore canceled share dialogs cleanly
    }
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#0747a6]/40 transition-all motion-reduce:transition-none flex flex-col justify-between">
      <div>
        {/* Platform Header */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="size-8 rounded-full text-white inline-flex items-center justify-center shrink-0"
              style={{ backgroundColor: meta.color }}
            >
              <PlatformIcon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#1a232c] truncate">
                {post.authorName}
              </p>
              <p className="text-[11px] text-slate-500">
                {locale === "en" ? meta.nameEn : meta.nameTe} •{" "}
                {formatSocialDate(post.publishedAt, locale)}
              </p>
            </div>
          </div>
          {post.isPinned && (
            <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#ffcb05] px-2 py-0.5 text-[10px] font-extrabold text-[#1a232c]">
              <Pin className="size-3" />
              <span>{locale === "en" ? "Pinned" : "పిన్"}</span>
            </span>
          )}
        </div>

        {/* Media Preview */}
        {previewThumb ? (
          <button
            type="button"
            onClick={() => onOpenPreview(post)}
            aria-label={
              locale === "en"
                ? `Open preview for ${post.authorName} post`
                : `${post.authorName} పోస్ట్ ప్రివ్యూ తెరవండి`
            }
            className="group relative block w-full aspect-video bg-slate-100 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0747a6]"
          >
            <Image
              src={previewThumb}
              alt={post.caption.slice(0, 90) || post.authorName}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
              className="size-full object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none"
            />
            {isVideoLike && (
              <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
                <span className="size-12 rounded-full bg-[#ed1c24] text-white inline-flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform motion-reduce:transition-none">
                  <Play className="size-5 ml-0.5 fill-white" />
                </span>
              </span>
            )}
            {mediaBadgeLabel && (
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white">
                {hasMultipleImages ? (
                  <Images className="size-3" />
                ) : isVideoLike ? (
                  <Film className="size-3" />
                ) : null}
                <span>{mediaBadgeLabel}</span>
              </span>
            )}
          </button>
        ) : (
          <div className="px-4 pt-3 flex items-center gap-2 text-[11px] font-semibold text-[#0747a6]">
            <MessageSquareText className="size-4 shrink-0" />
            <span>
              {post.embedUrl
                ? locale === "en"
                  ? "Interactive Social Embed Available"
                  : "ప్రత్యక్ష పోస్ట్ ప్రివ్యూ అందుబాటులో ఉంది"
                : locale === "en"
                  ? "Official Social Update"
                  : "అధికారిక సోషల్ ప్రకటన"}
            </span>
          </div>
        )}

        {/* Caption */}
        <div className="p-4 space-y-2">
          <p
            className={cn(
              "text-xs sm:text-sm text-[#1a232c] leading-relaxed whitespace-pre-line",
              !expanded && "line-clamp-3",
            )}
          >
            {post.caption ||
              (locale === "en"
                ? "View this update on our official channel."
                : "ఈ అప్‌డేట్ వివరాలను దిగువ లింక్‌లో చూడండి.")}
          </p>
          {(longCaption || Boolean(post.embedUrl)) && (
            <button
              type="button"
              onClick={() => {
                if (longCaption && !expanded) {
                  setExpanded(true);
                } else {
                  onOpenPreview(post);
                }
              }}
              className="text-xs font-bold text-[#0747a6] hover:text-[#018141] hover:underline cursor-pointer"
            >
              {expanded
                ? locale === "en"
                  ? "Open Full Preview"
                  : "పూర్తిగా చూడండి"
                : locale === "en"
                  ? "Read More"
                  : "మరింత చదవండి"}
            </button>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => void handleShare()}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#0747a6] hover:text-[#0747a6] cursor-pointer transition-colors"
        >
          {copied ? (
            <Check className="size-3.5 text-[#018141]" />
          ) : (
            <Share2 className="size-3.5" />
          )}
          <span>
            {copied
              ? locale === "en"
                ? "Copied"
                : "కాపీ అయింది"
              : locale === "en"
                ? "Share"
                : "షేర్"}
          </span>
        </button>

        <a
          href={post.originalPostUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#0747a6] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#018141] transition-colors"
        >
          <span>
            {locale === "en" ? "View Original Post" : "అసలు పోస్ట్ చూడండి"}
          </span>
          <ExternalLink className="size-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
}
