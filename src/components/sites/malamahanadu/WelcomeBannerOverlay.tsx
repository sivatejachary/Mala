"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { useLocale } from "@/lib/malamahanadu-store";

let dismissedInCurrentLoad = false;
const overlayListeners = new Set<() => void>();

function subscribeOverlay(listener: () => void): () => void {
  overlayListeners.add(listener);
  return () => {
    overlayListeners.delete(listener);
  };
}

function getClientOpenSnapshot(): boolean {
  return !dismissedInCurrentLoad;
}

function getServerOpenSnapshot(): boolean {
  return false;
}

/**
 * Dismisses the first-load welcome overlay for the active document runtime
 * so internal navigation does not re-open it until a fresh visit or reload.
 */
export function dismissWelcomeBanner(): void {
  if (dismissedInCurrentLoad) return;
  dismissedInCurrentLoad = true;
  for (const listener of overlayListeners) {
    listener();
  }
}

interface WelcomeBannerOverlayProps {
  enabled?: boolean;
  pathname: string;
}

/**
 * Full-viewport campaign poster overlay shown immediately when opening the
 * public portal while background content loads underneath, until dismissed
 * via the top-right close (X) button or Escape key.
 */
export function WelcomeBannerOverlay({
  enabled = true,
  pathname,
}: WelcomeBannerOverlayProps) {
  const locale = useLocale();
  const shouldShowForRoute =
    enabled &&
    !pathname.startsWith("/admin") &&
    pathname !== "/admin-login";
  const isOpen = useSyncExternalStore(
    subscribeOverlay,
    getClientOpenSnapshot,
    getServerOpenSnapshot,
  );
  const visible = shouldShowForRoute && isOpen;

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismissWelcomeBanner();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  if (!visible) return null;

  const isEnglish = locale === "en";
  const bannerSrc = isEnglish
    ? SITE_ASSETS.welcomePopupFireEn
    : SITE_ASSETS.welcomePopupFire;
  const bannerAlt = isEnglish
    ? "Hello Mala – Chalo Indira Park! Mala Maha Dharna — December 27, 2026 (Sunday) at Indira Park, Hyderabad. Demand: Allocate two points in the first 20 roster points."
    : "హలో మాల – చలో ఇందిరా పార్క్! మాలల మహా ధర్నా — 27 డిసెంబర్ 2026 ఆదివారం, ఇందిరా పార్క్, హైదరాబాద్. మొదటి 20 రోస్టర్ పాయింట్లలో రెండు పాయింట్లు కేటాయించాలి.";
  const closeLabel = isEnglish
    ? "Close banner"
    : "బ్యానర్ మూసివేయండి";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isEnglish
          ? "Mala Maha Dharna Announcement"
          : "మాలల మహా ధర్నా ప్రకటన"
      }
      className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xs p-5 sm:p-8"
    >
      <div className="relative flex items-center justify-center max-w-[90vw] max-h-[86dvh]">
        <button
          type="button"
          onClick={dismissWelcomeBanner}
          aria-label={closeLabel}
          title={closeLabel}
          autoFocus
          className="absolute -top-3.5 -right-3.5 z-10 size-10 sm:size-11 rounded-full bg-[#ed1c24] hover:bg-[#b91c1c] text-white border-2 border-[#ffcb05] shadow-[0_6px_22px_rgba(0,0,0,0.85)] inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="size-5 sm:size-6 stroke-[2.75]" />
        </button>

        <div className="rounded-2xl overflow-hidden border-2 border-[#ffcb05]/90 bg-[#140804] shadow-[0_24px_70px_rgba(0,0,0,0.9)]">
          <Image
            src={bannerSrc}
            alt={bannerAlt}
            width={864}
            height={1152}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="block w-auto max-w-[min(88vw,460px)] h-auto max-h-[84dvh] object-contain select-none"
          />
        </div>
      </div>
    </div>
  );
}
