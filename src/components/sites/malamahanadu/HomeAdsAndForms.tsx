"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ClipboardList, ExternalLink, Megaphone } from "lucide-react";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import type {
  AdBannerItem,
  GoogleFormItem,
  PortalLocale,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

function sanitizePortalHref(rawUrl: string): {
  safeHref: string;
  isExternal: boolean;
} {
  const cleaned = rawUrl.trim();
  if (!cleaned) return { safeHref: "/", isExternal: false };
  if (/^(javascript|data|vbscript):/i.test(cleaned)) {
    return { safeHref: "/", isExternal: false };
  }
  const normalized = /^www\./i.test(cleaned) ? `https://${cleaned}` : cleaned;
  const isExternal = /^https?:\/\//i.test(normalized);
  if (isExternal) {
    return { safeHref: normalized, isExternal: true };
  }
  return {
    safeHref: normalized.startsWith("/") ? normalized : `/${normalized}`,
    isExternal: false,
  };
}

function normalizeGoogleFormEmbedUrl(rawUrl: string): {
  canEmbed: boolean;
  embedUrl: string;
  openUrl: string;
} {
  const cleaned = rawUrl.trim();
  if (!cleaned || /^(javascript|data|vbscript):/i.test(cleaned)) {
    return { canEmbed: false, embedUrl: "", openUrl: "" };
  }

  const normalizedUrl = /^www\./i.test(cleaned)
    ? `https://${cleaned}`
    : cleaned;

  try {
    const parsed = new URL(normalizedUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { canEmbed: false, embedUrl: "", openUrl: "" };
    }

    const isDocsForm =
      parsed.hostname.includes("docs.google.com") &&
      parsed.pathname.includes("/forms/");

    if (isDocsForm) {
      const viewParsed = new URL(normalizedUrl);
      viewParsed.pathname = viewParsed.pathname.replace(/\/edit\/?$/i, "/viewform");
      const openUrl = viewParsed.toString();

      const embedParsed = new URL(openUrl);
      embedParsed.searchParams.set("embedded", "true");
      return {
        canEmbed: true,
        embedUrl: embedParsed.toString(),
        openUrl,
      };
    }

    return { canEmbed: false, embedUrl: "", openUrl: normalizedUrl };
  } catch {
    return { canEmbed: false, embedUrl: "", openUrl: "" };
  }
}

export function AdBannerFeedSection({
  ads,
  locale,
  variant = "mid_feed",
}: {
  ads: AdBannerItem[];
  locale: PortalLocale;
  variant?: AdBannerItem["placement"];
}) {
  if (ads.length === 0) return null;

  return (
    <section
      aria-label={locale === "en" ? "Sponsored Announcements" : "ప్రకటనలు & స్పాన్సర్‌షిప్"}
      className={cn(
        "mx-auto max-w-[1240px] px-4",
        variant === "top_banner" ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "grid gap-4",
          ads.length > 1 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1",
        )}
      >
        {ads.map((ad) => {
          const { safeHref: targetHref, isExternal } = sanitizePortalHref(ad.linkUrl);
          const cardContent = (
            <div className="group rounded-xl border border-amber-300 bg-gradient-to-r from-[#fffdf6] via-white to-[#e5f0ff]/40 p-3 sm:p-4 shadow-sm hover:border-[#0747a6] hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-4">
              {ad.imageUrl && (
                <Image
                  src={optimizeCloudinaryImageUrl(ad.imageUrl, 560)}
                  alt={ad.headline}
                  width={448}
                  height={224}
                  loading="lazy"
                  decoding="async"
                  className="w-full sm:w-56 h-28 sm:h-24 rounded-lg object-cover bg-slate-100 shrink-0"
                />
              )}
              <div className="min-w-0 flex-1 space-y-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ffcb05] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1a232c]">
                    <Megaphone className="size-3" />
                    <span>
                      {locale === "en" ? "Sponsored" : "ప్రకటన"}
                    </span>
                  </span>
                  {ad.sponsorName && (
                    <span className="text-[11px] font-bold text-[#0747a6]">
                      {ad.sponsorName}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#1a232c] group-hover:text-[#0747a6] line-clamp-1">
                  {ad.headline}
                </h3>
                {ad.description && (
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {ad.description}
                  </p>
                )}
              </div>
              {ad.ctaLabel && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0747a6] group-hover:bg-[#018141] px-4 py-2 text-xs font-bold text-white shrink-0 transition-colors">
                  <span>{ad.ctaLabel}</span>
                  {isExternal && <ExternalLink className="size-3.5" />}
                </span>
              )}
            </div>
          );

          return isExternal ? (
            <a
              key={ad.id}
              href={targetHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cardContent}
            </a>
          ) : (
            <Link key={ad.id} href={targetHref}>
              {cardContent}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function GoogleFormsEmbedSection({
  forms,
  locale,
}: {
  forms: GoogleFormItem[];
  locale: PortalLocale;
}) {
  const [selectedId, setSelectedId] = useState<string>("");

  if (forms.length === 0) return null;

  const activeForm =
    forms.find((f) => f.id === selectedId) ?? forms[0];
  const parsed = normalizeGoogleFormEmbedUrl(activeForm.formUrl);

  return (
    <section
      id="google-forms"
      className="mx-auto max-w-[1240px] px-4 py-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#0747a6] to-[#018141] px-5 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-[#ffcb05] text-[#1a232c] inline-flex items-center justify-center shrink-0">
              <ClipboardList className="size-5" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold">
                {locale === "en"
                  ? "Official Surveys & Google Forms"
                  : "అధికారిక గూగుల్ ఫారమ్‌లు & సర్వేలు"}
              </h2>
              <p className="text-xs text-blue-100">
                {locale === "en"
                  ? "Submit community feedback, event registration, and official surveys directly online"
                  : "సమాజ సర్వేలు, కార్యక్రమాల నమోదు మరియు వివరాలను నేరుగా ఆన్‌లైన్‌లో సమర్పించండి"}
              </p>
            </div>
          </div>

          {parsed.openUrl && (
            <a
              href={parsed.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffcb05] hover:bg-[#f5b800] px-4 py-2 text-xs font-extrabold text-[#1a232c] shrink-0 transition-colors"
            >
              <span>
                {activeForm.ctaLabel ||
                  (locale === "en" ? "Open Full Form" : "కొత్త ట్యాబ్‌లో తెరవండి")}
              </span>
              <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>

        {forms.length > 1 && (
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-2.5 flex flex-wrap gap-2">
            {forms.map((form) => (
              <button
                key={form.id}
                type="button"
                onClick={() => setSelectedId(form.id)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  activeForm.id === form.id
                    ? "bg-[#0747a6] text-white"
                    : "bg-white border border-slate-300 text-slate-700 hover:border-[#0747a6]",
                )}
              >
                {form.title}
              </button>
            ))}
          </div>
        )}

        <div className="p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              {activeForm.badge && (
                <span className="inline-block rounded-full bg-[#e5f0ff] px-2.5 py-0.5 text-[10px] font-bold text-[#0747a6] mb-1">
                  {activeForm.badge}
                </span>
              )}
              <h3 className="text-base sm:text-lg font-bold text-[#1a232c]">
                {activeForm.title}
              </h3>
              {activeForm.description && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {activeForm.description}
                </p>
              )}
            </div>
          </div>

          {parsed.canEmbed ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
              <iframe
                src={parsed.embedUrl}
                title={activeForm.title}
                className="w-full h-[580px] sm:h-[640px] border-0"
                loading="lazy"
              >
                Loading...
              </iframe>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#0747a6]/40 bg-[#e5f0ff]/40 p-6 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">
                {locale === "en"
                  ? "Click below to open and submit this official Google Form securely."
                  : "ఈ అధికారిక గూగుల్ ఫారమ్‌ను పూర్తి చేయడానికి క్రింది బటన్‌ను క్లిక్ చేయండి."}
              </p>
              {parsed.openUrl && (
                <a
                  href={parsed.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-6 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  <span>
                    {activeForm.ctaLabel ||
                      (locale === "en" ? "Open Google Form" : "గూగుల్ ఫారమ్ తెరవండి")}
                  </span>
                  <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
