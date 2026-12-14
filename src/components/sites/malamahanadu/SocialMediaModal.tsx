"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import {
  SOCIAL_PLATFORM_UI,
  formatSocialDate,
} from "@/components/sites/malamahanadu/SocialPostCard";
import type { PortalLocale, SocialPostRecord } from "@/types/malamahanadu";

export function SocialMediaModal({
  post,
  locale,
  onClose,
}: {
  post: SocialPostRecord | null;
  locale: PortalLocale;
  onClose: () => void;
}) {
  const [carouselState, setCarouselState] = useState<{ postId: string; idx: number }>({
    postId: "",
    idx: 0,
  });
  const activePostId = post?.id ?? "";
  const carouselIdx = carouselState.postId === activePostId ? carouselState.idx : 0;

  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && post.mediaUrls.length > 1) {
        setCarouselState((prev) => ({
          postId: post.id,
          idx: ((prev.postId === post.id ? prev.idx : 0) + 1) % post.mediaUrls.length,
        }));
      }
      if (e.key === "ArrowLeft" && post.mediaUrls.length > 1) {
        setCarouselState((prev) => ({
          postId: post.id,
          idx:
            ((prev.postId === post.id ? prev.idx : 0) - 1 + post.mediaUrls.length) %
            post.mediaUrls.length,
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post, onClose]);

  if (!post) return null;

  const meta = SOCIAL_PLATFORM_UI[post.platform];
  const Icon = meta.icon;
  const mediaCount = post.mediaUrls.length;
  const activeImage =
    mediaCount > 0 ? post.mediaUrls[carouselIdx % mediaCount] : post.thumbnailUrl;
  const isVideoEmbed =
    Boolean(post.embedUrl) &&
    (post.mediaType === "video" ||
      post.mediaType === "reel" ||
      post.mediaType === "short" ||
      !activeImage);

  const stepCarousel = (delta: number) => {
    if (mediaCount <= 1) return;
    setCarouselState({
      postId: post.id,
      idx: (carouselIdx + delta + mediaCount) % mediaCount,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.authorName}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-white overflow-hidden shadow-2xl my-6"
      >
        <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="size-8 rounded-full inline-flex items-center justify-center shrink-0 border border-white/30"
              style={{ backgroundColor: meta.color }}
            >
              <Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-[#ffcb05] truncate">
                {post.authorName}
              </h3>
              <p className="text-[11px] text-blue-100">
                {locale === "en" ? meta.nameEn : meta.nameTe} •{" "}
                {formatSocialDate(post.publishedAt, locale)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "en" ? "Close dialog" : "మూసివేయండి"}
            className="rounded-full p-1 hover:bg-white/20 cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {isVideoEmbed && post.embedUrl ? (
          <div className="bg-black w-full aspect-video">
            <iframe
              src={post.embedUrl}
              title={post.caption || post.authorName}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        ) : activeImage ? (
          <div className="relative bg-slate-950 flex items-center justify-center min-h-[260px] max-h-[65vh]">
            <Image
              src={activeImage}
              alt={post.caption.slice(0, 120) || post.authorName}
              width={1080}
              height={720}
              className="max-h-[65vh] w-auto object-contain"
            />
            {mediaCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepCarousel(-1)}
                  aria-label={locale === "en" ? "Previous photo" : "మునుపటి చిత్రం"}
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-black/70 text-white inline-flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCarousel(1)}
                  aria-label={locale === "en" ? "Next photo" : "తదుపరి చిత్రం"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-black/70 text-white inline-flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <ChevronRight className="size-5" />
                </button>
                <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-white">
                  {(carouselIdx % mediaCount) + 1} / {mediaCount}
                </span>
              </>
            )}
          </div>
        ) : null}

        <div className="p-5 space-y-4">
          <p className="text-sm text-[#1a232c] leading-relaxed whitespace-pre-line">
            {post.caption}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <a
              href={post.originalPostUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0747a6] px-4 py-2 text-xs font-bold text-white hover:bg-[#018141] transition-colors"
            >
              <span>
                {locale === "en" ? "View Original Post" : "అసలు పోస్ట్ చూడండి"}
              </span>
              <ExternalLink className="size-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {locale === "en" ? "Close" : "మూసివేయండి"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
