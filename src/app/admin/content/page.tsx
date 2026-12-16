"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FileEdit,
  Globe,
  Images,
  Landmark,
  Layers,
  Megaphone,
  Newspaper,
  Sparkles,
  Users,
  Vote,
} from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  BannersAndTickerEditor,
  InitiativesEditor,
  LeadersAndDistrictsEditor,
  NewsArticlesEditor,
  SchemesEditor,
} from "@/components/sites/malamahanadu/cms/CmsListEditors";
import {
  KnowledgeCentreEditor,
  VisionActivitiesFaqEditor,
} from "@/components/sites/malamahanadu/cms/CmsSectionsEditors";
import {
  AdsEditor,
  GoogleFormsEditor,
  PollAdminEditor,
} from "@/components/sites/malamahanadu/cms/CmsEngagementEditors";
import { getPortalContent } from "@/lib/malamahanadu-i18n";
import {
  resetCmsSectionToDefault,
  saveCmsSection,
  useCmsOverrides,
  useLocale,
} from "@/lib/malamahanadu-store";
import type { CmsSectionKey, PortalLocale } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

type CmsTab =
  | "news"
  | "google_forms"
  | "polling"
  | "ads"
  | "schemes"
  | "initiatives"
  | "banners"
  | "leaders"
  | "vision_faq"
  | "knowledge";

const VALID_TABS = new Set<CmsTab>([
  "news",
  "google_forms",
  "polling",
  "ads",
  "schemes",
  "initiatives",
  "banners",
  "leaders",
  "vision_faq",
  "knowledge",
]);

function AdminContentWorkspace() {
  const uiLocale = useLocale();
  const searchParams = useSearchParams();
  const overrides = useCmsOverrides();

  const paramTabRaw = searchParams.get("tab") as CmsTab | null;
  const paramTab = paramTabRaw && VALID_TABS.has(paramTabRaw) ? paramTabRaw : null;
  const [editLocale, setEditLocale] = useState<PortalLocale>("te");
  const [trackedTabParam, setTrackedTabParam] = useState<CmsTab | null>(paramTab);
  const [activeTab, setActiveTab] = useState<CmsTab>(() => paramTab ?? "news");
  if (paramTab !== trackedTabParam) {
    setTrackedTabParam(paramTab);
    if (paramTab) {
      setActiveTab(paramTab);
    }
  }
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const editedContent = getPortalContent(editLocale, overrides);

  const handleSaveSection = async <T,>(
    section: CmsSectionKey,
    nextData: T,
    msg: string,
  ): Promise<boolean> => {
    setSaving(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      await saveCmsSection(editLocale, section, nextData);
      setStatusMessage(msg);
      return true;
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to save changes.",
      );
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleResetSection = async (section: CmsSectionKey, msg: string) => {
    setSaving(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      await resetCmsSectionToDefault(editLocale, section);
      setStatusMessage(msg);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to reset section.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleNotify = (msg: string, isError = false) => {
    if (isError) {
      setErrorMessage(msg);
      setStatusMessage("");
    } else {
      setStatusMessage(msg);
      setErrorMessage("");
    }
  };

  const tabs: {
    id: CmsTab;
    labelTe: string;
    labelEn: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "news", labelTe: "వార్తలు & పోస్టులు", labelEn: "News & Posts", icon: Newspaper },
    { id: "google_forms", labelTe: "గూగుల్ ఫారమ్‌లు", labelEn: "Google Forms", icon: ClipboardList },
    { id: "polling", labelTe: "లైవ్ పోలింగ్", labelEn: "Live Polling", icon: Vote },
    { id: "ads", labelTe: "యాడ్స్ & స్పాన్సర్లు", labelEn: "Ads & Banners", icon: Megaphone },
    { id: "schemes", labelTe: "ప్రభుత్వ పథకాలు", labelEn: "Govt Schemes", icon: Landmark },
    { id: "initiatives", labelTe: "కార్యక్రమాలు & సభలు", labelEn: "Programs & Events", icon: Layers },
    { id: "banners", labelTe: "బ్యానర్లు & టిక్కర్", labelEn: "Banners & Ticker", icon: Images },
    { id: "leaders", labelTe: "నాయకులు & జిల్లాలు", labelEn: "Leaders & Districts", icon: Users },
    { id: "vision_faq", labelTe: "విజన్, మిషన్ & Q&As", labelEn: "Vision, Mission & Q&As", icon: Sparkles },
    { id: "knowledge", labelTe: "విజ్ఞాన కేంద్రం", labelEn: "Knowledge Centre", icon: BookOpen },
  ];

  return (
    <AdminShell
      title={
        uiLocale === "en"
          ? "Website Content, Google Forms, Polling & Ads CMS"
          : "వెబ్‌సైట్ పోస్టులు, గూగుల్ ఫారమ్‌లు, పోలింగ్ & యాడ్స్ నిర్వహణ (CMS)"
      }
      subtitle={
        uiLocale === "en"
          ? "Publish posts, embed Google Forms, run live polls, upload ad banners, and update any website section"
          : "ఫోటోలు/పోస్టులు అప్‌లోడ్, గూగుల్ ఫారమ్‌లు, ప్రజా పోలింగ్, ప్రకటనలు (Ads) & అన్ని సెక్షన్లను అడ్మిన్ సులభంగా నిర్వహించండి"
      }
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0747a6]">
              <Globe className="size-4" />
              <span>
                {uiLocale === "en"
                  ? "Editing Language Version:"
                  : "మీరు ఎడిట్ చేస్తున్న భాష:"}
              </span>
            </span>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 gap-1">
              <button
                type="button"
                onClick={() => setEditLocale("te")}
                className={cn(
                  "rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  editLocale === "te"
                    ? "bg-[#0747a6] text-white shadow-2xs"
                    : "text-slate-700 hover:bg-white",
                )}
              >
                తెలుగు (Default Site)
              </button>
              <button
                type="button"
                onClick={() => setEditLocale("en")}
                className={cn(
                  "rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                  editLocale === "en"
                    ? "bg-[#0747a6] text-white shadow-2xs"
                    : "text-slate-700 hover:bg-white",
                )}
              >
                English Version
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/gallery"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-3.5 py-2 text-xs font-bold text-white transition-colors"
            >
              <Images className="size-4" />
              <span>
                {uiLocale === "en"
                  ? "Photo & Video Gallery"
                  : "గ్యాలరీ ఫోటో / వీడియో అప్‌లోడ్"}
              </span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0747a6] hover:bg-[#ffcb05] hover:text-[#1a232c]"
            >
              <FileEdit className="size-3.5" />
              <span>
                {uiLocale === "en" ? "Preview Live Site" : "వెబ్‌సైట్ చూడండి"}
              </span>
            </Link>
          </div>
        </div>

        {statusMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 flex items-center gap-2 text-xs sm:text-sm font-bold text-[#018141]">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-bold text-[#d71920]">
            {errorMessage}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`cms-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setStatusMessage("");
                  setErrorMessage("");
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer",
                  active
                    ? "bg-[#0747a6] text-white shadow-sm ring-2 ring-[#ffcb05]"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-[#0747a6] hover:text-[#0747a6]",
                )}
              >
                <Icon className="size-4" />
                <span>{uiLocale === "en" ? tab.labelEn : tab.labelTe}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-4 sm:p-6">
          {activeTab === "news" && (
            <NewsArticlesEditor
              key={`news-${editLocale}`}
              items={editedContent.newsArticles}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "google_forms" && (
            <GoogleFormsEditor
              key={`gf-${editLocale}`}
              items={editedContent.googleForms}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "polling" && (
            <PollAdminEditor
              key={`poll-${editLocale}`}
              locale={editLocale}
              onNotify={handleNotify}
            />
          )}

          {activeTab === "ads" && (
            <AdsEditor
              key={`ads-${editLocale}`}
              items={editedContent.ads}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "schemes" && (
            <SchemesEditor
              key={`schemes-${editLocale}`}
              items={editedContent.governmentSchemes}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "initiatives" && (
            <InitiativesEditor
              key={`init-${editLocale}`}
              items={editedContent.regionalInitiatives}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "banners" && (
            <BannersAndTickerEditor
              key={`banners-${editLocale}`}
              heroSlides={editedContent.heroSlides}
              tickerHeadlines={editedContent.tickerHeadlines}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "leaders" && (
            <LeadersAndDistrictsEditor
              key={`leaders-${editLocale}`}
              keyLeaders={editedContent.keyLeaders}
              importantPersons={editedContent.importantPersons}
              districtPresidents={editedContent.districtPresidents}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "vision_faq" && (
            <VisionActivitiesFaqEditor
              key={`vm-${editLocale}`}
              visionMission={editedContent.visionMission}
              coreActivities={editedContent.coreActivities}
              digitalMovement={editedContent.digitalMovement}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}

          {activeTab === "knowledge" && (
            <KnowledgeCentreEditor
              key={`kc-${editLocale}`}
              items={editedContent.knowledgeCentre}
              locale={editLocale}
              saving={saving}
              onSaveSection={handleSaveSection}
              onResetSection={handleResetSection}
            />
          )}
        </div>
      </div>
    </AdminShell>
  );
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={null}>
      <AdminContentWorkspace />
    </Suspense>
  );
}
