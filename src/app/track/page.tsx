"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Lock,
  Search,
  ShieldCheck,
} from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { getUiCopy } from "@/lib/malamahanadu-i18n";
import {
  trackComplaintRecord,
  useLocale,
} from "@/lib/malamahanadu-store";
import { cn } from "@/lib/utils";
import type { ApplicationTrackingResult } from "@/types/malamahanadu";

const UNIT_TRANSLATIONS_TE: Record<string, string> = {
  "Education Cell & Monitoring Desk": "ఎడ్యుకేషన్ సెల్ & మానిటరింగ్ డెస్క్",
  "Employment & Legal Aid Wing": "ఉపాధి & న్యాయ సహాయ విభాగం",
  "Rural & Farmer Support Cell": "గ్రామీణ & రైతు సహాయ విభాగం",
  "Medical & Welfare Confidential Desk": "వైద్య & సంక్షేమ గోప్యతా విభాగం",
  "24/7 Monitoring & Support Cell": "24/7 మానిటరింగ్ & సపోర్ట్ సెల్",
};

const NOTE_TRANSLATIONS_TE: Record<string, string> = {
  "Application recorded and queued for verification.":
    "దరఖాస్తు నమోదు చేయబడింది మరియు పరిశీలన కోసం క్యూలో ఉంచబడింది.",
  "Assigned reviewer is verifying supporting documents and coordinating next steps.":
    "నియమించబడిన అధికారి సంబంధిత పత్రాలను పరిశీలిస్తూ తదుపరి చర్యలు సమన్వయం చేస్తున్నారు.",
  "Necessary support or institutional follow-up action has been completed.":
    "అవసరమైన సహాయం లేదా సంస్థాగత ఫాలో-అప్ చర్యలు పూర్తయ్యాయి.",
  "Case closed after verification and resolution.":
    "పరిశీలన మరియు పరిష్కారం పూర్తయిన తర్వాత కేసు మూసివేయబడింది.",
};

function formatTrackingDate(raw: string, locale: "te" | "en"): string {
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) return raw;
  return new Date(parsed).toLocaleDateString(
    locale === "te" ? "te-IN" : "en-IN",
    { day: "2-digit", month: "short", year: "numeric" },
  );
}

function subscribeNoop(): () => void {
  return () => {};
}

export default function TrackApplicationPage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.track;
  const complaintCategories = ui.complaints.categories;

  const urlRef = useSyncExternalStore(
    subscribeNoop,
    () =>
      new URLSearchParams(window.location.search)
        .get("ref")
        ?.trim()
        .toUpperCase() ?? "",
    () => "",
  );
  const [referenceIdOverride, setReferenceIdOverride] = useState<string | null>(null);
  const referenceId = referenceIdOverride ?? urlRef;
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ApplicationTrackingResult | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedRef = referenceId.trim().toUpperCase();
    const cleanedPhone = phoneNumber.replace(/\D/g, "").slice(-10);

    if (!cleanedRef || cleanedPhone.length !== 10) {
      setError(t.errMissing);
      setResult(null);
      return;
    }

    setError("");
    setIsLoading(true);
    try {
      const tracking = await trackComplaintRecord(cleanedRef, cleanedPhone);
      setResult(tracking);
    } catch (err) {
      setResult(null);
      setError(err instanceof Error && err.message ? err.message : t.errNotFound);
    } finally {
      setIsLoading(false);
    }
  };

  const categoryLabel = result
    ? complaintCategories.find((cat) => cat.value === result.category)?.label ??
      result.category
    : "";

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1140px] px-4 py-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="bg-[#0747a6] text-white px-6 py-4">
              <h2 className="text-lg sm:text-xl font-bold">{t.formTitle}</h2>
              <p className="text-xs text-blue-100 mt-1">{t.formDesc}</p>
            </div>

            <form noValidate onSubmit={handleTrack} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.refLabel}
                </label>
                <div className="relative">
                  <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={referenceId}
                    onChange={(e) => setReferenceIdOverride(e.target.value)}
                    placeholder={t.refPlaceholder}
                    className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm font-mono uppercase focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-[#d71920]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-[#0747a6] hover:bg-[#018141] disabled:opacity-60 py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
              >
                {isLoading ? t.checking : t.submitBtn}
              </button>

              <div className="pt-2 border-t border-slate-100 text-center">
                <Link
                  href="/complaints"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0747a6] hover:underline"
                >
                  <span>{t.newApplicationLink}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-emerald-200 bg-[#f0fdf4] p-5 flex items-start gap-3.5 shadow-2xs">
              <div className="size-10 rounded-full bg-[#018141] text-white inline-flex items-center justify-center shrink-0">
                <Lock className="size-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-[#018141]">
                  {t.privacyNoteTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {t.privacyNoteBody}
                </p>
              </div>
            </div>

            {result ? (
              <div
                data-testid="tracking-result-card"
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-md"
              >
                <div className="bg-gradient-to-r from-[#1a1f37] to-[#0747a6] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-5 text-[#ffcb05]" />
                    <h3 className="text-base sm:text-lg font-bold">
                      {t.statusOverviewTitle}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018141] px-3 py-1 text-[11px] font-bold text-white">
                    <Lock className="size-3" />
                    <span>{t.privacyProtectedTag}</span>
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  {/* 4-Stage Horizontal Stepper */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    {t.stages.map((stage) => {
                      const completed = result.currentStageIndex >= stage.step;
                      const current = result.currentStageIndex === stage.step;
                      return (
                        <div
                          key={stage.step}
                          className={cn(
                            "rounded-xl border p-3.5 transition-colors",
                            current
                              ? "border-[#0747a6] bg-[#e5f0ff]/60 ring-2 ring-[#0747a6]/20"
                              : completed
                                ? "border-emerald-200 bg-emerald-50/70"
                                : "border-slate-200 bg-slate-50 opacity-75",
                          )}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className={cn(
                                "size-6 rounded-full text-xs font-extrabold inline-flex items-center justify-center",
                                completed
                                  ? "bg-[#018141] text-white"
                                  : "bg-slate-200 text-slate-600",
                              )}
                            >
                              {completed ? (
                                <CheckCircle2 className="size-3.5" />
                              ) : (
                                stage.step
                              )}
                            </span>
                            <span className="text-[10px] font-bold text-slate-500">
                              {stage.step} / 4
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-[#1a232c]">
                            {stage.title}
                          </p>
                          <p className="text-[11px] text-slate-600 leading-snug mt-0.5">
                            {stage.sub}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Non-PII Metadata Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                      <p className="text-[11px] font-bold text-slate-500">
                        {t.refIdCaption}
                      </p>
                      <p className="font-mono font-bold text-[#0747a6]">
                        {result.referenceId}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1">
                      <p className="text-[11px] font-bold text-slate-500">
                        {t.categoryCaption}
                      </p>
                      <p className="font-bold text-[#1a232c]">{categoryLabel}</p>
                    </div>

                    <div className="rounded-xl bg-[#fffdf6] border border-amber-200 p-4 space-y-1 sm:col-span-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0747a6]">
                        <Building2 className="size-3.5" />
                        <span>{t.unitCaption}</span>
                      </p>
                      <p className="font-bold text-[#1a232c]">
                        {locale === "te"
                          ? UNIT_TRANSLATIONS_TE[result.assignedUnit] ?? result.assignedUnit
                          : result.assignedUnit}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#e5f0ff]/40 border border-blue-200 p-4 space-y-1.5 sm:col-span-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0747a6]">
                        <ClipboardList className="size-3.5" />
                        <span>{t.actionCaption}</span>
                      </p>
                      <p className="text-slate-800 font-medium leading-relaxed">
                        {locale === "te"
                          ? NOTE_TRANSLATIONS_TE[result.actionNote] ?? result.actionNote
                          : result.actionNote}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-2 sm:col-span-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarClock className="size-4 text-[#0747a6]" />
                        <strong>{t.submittedCaption}:</strong>{" "}
                        {formatTrackingDate(result.submittedDate, locale)}
                      </span>
                      <span>
                        <strong>{t.updatedCaption}:</strong>{" "}
                        {formatTrackingDate(result.updatedDate, locale)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
                <h3 className="text-base font-bold text-[#0747a6]">
                  {locale === "en"
                    ? "Who Can Use This Privacy-Safe Tracker?"
                    : "ఈ ట్రాకర్‌ను ఎవరు వినియోగించవచ్చు?"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    {locale === "en"
                      ? "• Students requesting ePASS / Jnanabhumi scholarships or fee aid"
                      : "• స్కాలర్‌షిప్ & ఫీజు సహాయం కోసం దరఖాస్తు చేసిన విద్యార్థులు"}
                  </div>
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    {locale === "en"
                      ? "• Unemployed youth seeking job referral or skill assistance"
                      : "• ఉద్యోగ & నైపుణ్య సహాయం కోరిన నిరుద్యోగ యువత"}
                  </div>
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    {locale === "en"
                      ? "• Farmers seeking agricultural inputs, land rights, or crop relief"
                      : "• వ్యవసాయం, భూ హక్కుల సమస్యలు తెలిపిన రైతులు"}
                  </div>
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    {locale === "en"
                      ? "• Families requesting medical helpdesk support (private medical details stay hidden)"
                      : "• వైద్య సహాయం కోరిన పేద కుటుంబాలు (వైద్య వివరాలు పూర్తిగా గోప్యంగా ఉంటాయి)"}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
