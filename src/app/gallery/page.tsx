"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Images, Play, Video, X } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { RegionSwitcher } from "@/components/sites/malamahanadu/RegionSwitcher";
import { useGalleryItems, useLocale, useRegion } from "@/lib/malamahanadu-store";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { filterByRegion, getUiCopy, localizeGalleryItem } from "@/lib/malamahanadu-i18n";
import { cn } from "@/lib/utils";

function getVideoEmbedInfo(src: string): { isDirectVideo: boolean; embedSrc: string } {
  const cleaned = src.trim();
  if (
    /\.(mp4|webm|ogg)(\?|#|$)/i.test(cleaned) ||
    cleaned.startsWith("/sites/") ||
    cleaned.startsWith("/api/uploads/")
  ) {
    return { isDirectVideo: true, embedSrc: cleaned };
  }
  try {
    const parsed = new URL(cleaned);
    if (parsed.hostname.includes("youtube.com") && parsed.searchParams.get("v")) {
      const vidId = parsed.searchParams.get("v")!;
      return {
        isDirectVideo: false,
        embedSrc: `https://www.youtube.com/embed/${encodeURIComponent(vidId)}?autoplay=1`,
      };
    }
    if (parsed.hostname === "youtu.be" && parsed.pathname.length > 1) {
      const vidId = parsed.pathname.slice(1).split("/")[0];
      return {
        isDirectVideo: false,
        embedSrc: `https://www.youtube.com/embed/${encodeURIComponent(vidId)}?autoplay=1`,
      };
    }
  } catch {
    // ignore malformed URL
  }
  return { isDirectVideo: false, embedSrc: cleaned };
}

export default function GalleryPage() {
  const locale = useLocale();
  const region = useRegion();
  const ui = getUiCopy(locale);
  const t = ui.gallery;
  const rawItems = useGalleryItems();
  const [activeCategory, setActiveCategory] = useState<string>("__ALL__");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedItemId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItemId(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemId]);

  const items = rawItems.map((item) => {
    const localized = localizeGalleryItem(item, locale);
    return {
      id: localized.id,
      canonicalCategory: localizeGalleryItem(item, "en").category,
      item: localized,
      region: localized.region,
    };
  });
  const scopedEntries = filterByRegion(items, region);
  const visibleEntries = scopedEntries.length > 0 ? scopedEntries : items;

  const filtered =
    activeCategory === "__ALL__"
      ? visibleEntries.map((entry) => entry.item)
      : visibleEntries
          .filter((entry) => entry.canonicalCategory === activeCategory)
          .map((entry) => entry.item);

  const selectedItem = selectedItemId
    ? items.find((entry) => entry.item.id === selectedItemId)?.item ?? null
    : null;

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-slate-200 bg-[#fffdf6] px-4 py-3.5 shadow-2xs">
          <p className="text-xs font-bold text-[#0747a6]">
            {ui.regionSwitcher.scopeHints[region]}
          </p>
          <RegionSwitcher variant="prominent" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex flex-wrap gap-2">
            {t.categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  "inline-flex items-center justify-center rounded-full px-4 py-2 text-xs sm:text-sm font-bold leading-none transition-colors cursor-pointer",
                  activeCategory === cat.key
                    ? "bg-[#0747a6] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-[#ffcb05] hover:text-[#1a232c]",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {t.countPrefix} {filtered.length} {t.countSuffix}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-[#fffdf6] p-12 text-center space-y-2">
              <div className="mx-auto size-12 rounded-full bg-[#0747a6]/10 text-[#0747a6] inline-flex items-center justify-center">
                <Images className="size-6" />
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6]">
                {locale === "en"
                  ? "Photo & Video Gallery Updating Soon"
                  : "ఫోటో & వీడియో గ్యాలరీ వివరాలు త్వరలో నవీకరించబడతాయి"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                {locale === "en"
                  ? "Official program photos and event videos will appear here once uploaded."
                  : "అధికారిక కార్యక్రమాల చిత్రాలు మరియు వీడియోలు జోడించబడిన వెంటనే ఇక్కడ ప్రదర్శించబడతాయి."}
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItemId(item.id)}
                className="group text-left rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:border-[#0747a6] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="relative h-56 bg-slate-900 overflow-hidden">
                  <Image
                    src={optimizeCloudinaryImageUrl(item.thumbnail, 560)}
                    alt={item.title}
                    width={560}
                    height={360}
                    loading={idx < 6 ? "eager" : "lazy"}
                    decoding="async"
                    className="size-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1.5 text-[11px] font-bold leading-none text-white">
                    {item.type === "video" ? (
                      <Video className="size-3 shrink-0 text-[#ffcb05]" />
                    ) : (
                      <Images className="size-3 shrink-0 text-[#ffcb05]" />
                    )}
                    <span>{item.category}</span>
                  </span>
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="size-12 rounded-full bg-[#ed1c24] text-white inline-flex items-center justify-center shadow-lg">
                        <Play className="size-5 ml-0.5" />
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-1">
                  <h2 className="text-base font-bold text-[#0747a6] line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-500">{item.date}</p>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 pt-1">
                    {item.description}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {selectedItem && (() => {
        const videoMedia = getVideoEmbedInfo(selectedItem.src);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedItemId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl bg-white overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0747a6] text-white">
                <h3 className="text-sm sm:text-base font-bold truncate pr-4">
                  {selectedItem.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedItemId(null)}
                  aria-label={t.closeLabel}
                  className="rounded-full p-1 hover:bg-white/20 cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="bg-black flex items-center justify-center">
                {selectedItem.type === "video" ? (
                  <div className="w-full aspect-video bg-black flex items-center justify-center">
                    {videoMedia.isDirectVideo ? (
                      <video
                        src={videoMedia.embedSrc}
                        poster={optimizeCloudinaryImageUrl(selectedItem.thumbnail, 800)}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="size-full object-contain"
                      />
                    ) : (
                      <iframe
                        src={videoMedia.embedSrc}
                        title={selectedItem.title}
                        className="size-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                ) : (
                  <Image
                    src={optimizeCloudinaryImageUrl(selectedItem.src, 1400)}
                    alt={selectedItem.title}
                    width={1400}
                    height={900}
                    decoding="async"
                    className="max-h-[70vh] w-auto h-auto max-w-full object-contain"
                  />
                )}
              </div>
              <div className="p-4 flex items-center justify-between gap-4 text-sm text-slate-700">
                <p>{selectedItem.description}</p>
                <span className="shrink-0 text-xs font-bold text-[#0747a6]">
                  {selectedItem.date}
                </span>
              </div>
            </div>
          </div>
        );
      })()}
    </SiteShell>
  );
}
