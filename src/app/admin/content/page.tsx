"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  FileEdit,
  Globe,
  Images,
  Landmark,
  Layers,
  Newspaper,
  Sparkles,
  Users,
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
  | "schemes"
  | "initiatives"
  | "banners"
  | "leaders"
  | "vision_faq"
  | "knowledge";

export default function AdminContentPage() {
  const uiLocale = useLocale();
  const overrides = useCmsOverrides();

  const [editLocale, setEditLocale] = useState<PortalLocale>("te");
  const [activeTab, setActiveTab] = useState<CmsTab>("news");
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const editedContent = getPortalContent(editLocale, overrides);

  const handleSaveSection = async <T,>(
    section: CmsSectionKey,
    nextData: T,
    msg: string,
  ) => {
    setSaving(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      await saveCmsSection(editLocale, section, nextData);
      setStatusMessage(msg);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to save changes.",
      );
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

  const tabs: {
    id: CmsTab;
    labelTe: string;
    labelEn: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "news", labelTe: "వార్తలు & పోస్టులు", labelEn: "News & Posts", icon: Newspaper },
    { id: "schemes", labelTe: "ప్రభుత్వ పథకాలు", labelEn: "Govt Schemes", icon: Landmark },
    { id: "initiatives", labelTe: "కార్యక్రమాలు & సభలు", labelEn: "Programs & Events", icon: Layers },
    { id: "banners", labelTe: "బ్యానర్లు & టిక్కర్", labelEn: "Banners & Ticker", icon: Images },
    { id: "leaders", labelTe: "నాయకులు & జిల్లాలు", labelEn: "Leaders & Districts", icon: Users },
    { id: "vision_faq", labelTe: "విజన్, మిషన్ & 8 Q&As", labelEn: "Vision, Mission & 8 Q&As", icon: Sparkles },
    { id: "knowledge", labelTe: "విజ్ఞాన కేంద్రం", labelEn: "Knowledge Centre", icon: BookOpen },
  ];

  return (
    <AdminShell
      title={
        uiLocale === "en"
          ? "Website Content & Posts CMS"
          : "వెబ్‌సైట్ పోస్టులు, వార్తలు, పథకాలు & సెక్షన్ల నిర్వహణ (CMS)"
      }
      subtitle={
        uiLocale === "en"
          ? "Upload photos, publish/edit/delete news posts, welfare schemes, hero banners, leaders, FAQs, and page sections"
          : "అడ్మిన్ లాగిన్‌తో ఫోటోలు, పోస్టులు, వార్తలు, పథకాలు, బ్యానర్లు, నాయకులు మరియు Q&As సులభంగా అప్‌డేట్ లేదా తొలగించండి"
      }
    >
      <div className="space-y-6">
        {/* Top Editing Locale Bar + Quick Link to Gallery */}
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

        {/* Status Feedback */}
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

        {/* Section Selector Tabs */}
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

        {/* Active Section Editor */}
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
