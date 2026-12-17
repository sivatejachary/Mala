"use client";

import Image from "next/image";

import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  User,
  X,
} from "lucide-react";
import { AdminMediaUploader } from "@/components/sites/malamahanadu/AdminMediaUploader";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import type {
  CmsSectionKey,
  DistrictPresident,
  GovernmentSchemeCategory,
  GovernmentSchemeItem,
  HeroSlideItem,
  InitiativeCategory,
  KeyLeader,
  NewsArticle,
  PortalLocale,
  PortalRegion,
  RegionalInitiativeItem,
  TickerHeadlineItem,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

interface ListEditorCommonProps {
  locale: PortalLocale;
  saving: boolean;
  onSaveSection: <T>(section: CmsSectionKey, nextData: T, msg: string) => Promise<boolean>;
  onResetSection: (section: CmsSectionKey, msg: string) => Promise<void>;
}

function reorderList<T>(items: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

function RegionSelect({
  value,
  onChange,
  locale,
}: {
  value: PortalRegion;
  onChange: (r: PortalRegion) => void;
  locale: PortalLocale;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as PortalRegion)}
      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
    >
      <option value="central">
        {locale === "en" ? "Central (Both States)" : "కేంద్రం / రెండు రాష్ట్రాలు"}
      </option>
      <option value="telangana">
        {locale === "en" ? "Telangana" : "తెలంగాణ"}
      </option>
      <option value="andhra_pradesh">
        {locale === "en" ? "Andhra Pradesh" : "ఆంధ్రప్రదేశ్"}
      </option>
    </select>
  );
}

export function NewsArticlesEditor({
  items,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: ListEditorCommonProps & { items: NewsArticle[] }) {
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (!editing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editing]);

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: `news-${Date.now()}`,
      slug: `post-${Date.now()}`,
      title: "",
      category: locale === "en" ? "Community News" : "సమాజ వార్త",
      categoryColor: "blue",
      date: locale === "en" ? "Dec 2026" : "డిసెంబర్ 2026",
      image: SITE_ASSETS.gathering1,
      excerpt: "",
      body: [""],
      author: locale === "en" ? "Mala Mahanadu Media" : "మాల మహానాడు మీడియా",
      featured: true,
      region: "central",
    });
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const cleaned: NewsArticle = {
      ...editing,
      title: editing.title.trim(),
      slug:
        editing.slug.trim() ||
        editing.id.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
      excerpt: editing.excerpt.trim() || editing.body[0] || editing.title.trim(),
      body: editing.body.map((b) => b.trim()).filter(Boolean),
    };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "newsArticles",
      next,
      locale === "en" ? "News post saved!" : "వార్తా పోస్ట్ సేవ్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  const handleDelete = async (id: string, title: string) => {
    if (
      !window.confirm(
        locale === "en"
          ? `Delete news post "${title}"?`
          : `"${title}" వార్తా పోస్ట్‌ను తొలగించాలా?`,
      )
    ) {
      return;
    }
    const next = items.filter((x) => x.id !== id);
    await onSaveSection(
      "newsArticles",
      next,
      locale === "en" ? "News post deleted." : "వార్తా పోస్ట్ తొలగించబడింది.",
    );
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    await onSaveSection(
      "newsArticles",
      reorderList(items, index, delta),
      locale === "en" ? "Post order updated." : "వార్తల క్రమం మార్చబడింది.",
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `News Posts & Bulletins (${items.length})`
              : `వార్తలు & పోస్టులు (${items.length})`}
          </h2>
          <p className="text-xs text-slate-500">
            {locale === "en"
              ? "Upload new articles with photos, mark Top Featured Carousel items, edit text, or delete posts."
              : "కొత్త వార్తలు, ఫోటోలు అప్‌లోడ్ చేయండి, టెక్స్ట్ సవరించండి లేదా పోస్టులను తొలగించండి."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (
                window.confirm(
                  locale === "en"
                    ? "Reset all news posts to default?"
                    : "అన్ని వార్తలను డిఫాల్ట్‌కు మార్చాలా?",
                )
              ) {
                void onResetSection(
                  "newsArticles",
                  locale === "en"
                    ? "News posts reset to defaults."
                    : "వార్తలు డిఫాల్ట్‌కు మార్చబడ్డాయి.",
                );
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            <span>{locale === "en" ? "New News Post" : "కొత్త పోస్ట్ అప్‌లోడ్"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {items.map((article, idx) => (
          <div
            key={article.id}
            className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
          >
            <div className="flex items-start gap-3 min-w-0">
              <Image
                src={article.image}
                alt={article.title}
                width={192}
                height={128}
                className="w-24 h-16 rounded-lg object-cover bg-slate-100 shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-[#e5f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0747a6]">
                    {article.category}
                  </span>
                  {article.featured && (
                    <span className="rounded bg-[#ffcb05] px-2 py-0.5 text-[10px] font-bold text-[#1a232c]">
                      Featured
                    </span>
                  )}
                  <span className="text-[11px] text-slate-500">{article.date}</span>
                </div>
                <h3 className="text-sm font-bold text-[#1a232c] line-clamp-1">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-1">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0 || saving}
                onClick={() => handleMove(idx, -1)}
                className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                title="Move Up"
              >
                <ArrowUp className="size-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === items.length - 1 || saving}
                onClick={() => handleMove(idx, 1)}
                className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                title="Move Down"
              >
                <ArrowDown className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing(article);
                }}
                className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Edit3 className="size-3.5" />
                <span>{locale === "en" ? "Edit" : "సవరించు"}</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleDelete(article.id, article.title)}
                className="inline-flex items-center gap-1 rounded bg-[#d71920] disabled:opacity-60 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>{locale === "en" ? "Delete" : "తొలగించు"}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNew
                  ? locale === "en"
                    ? "Publish New Post / News"
                    : "కొత్త వార్త / పోస్ట్ అప్‌లోడ్"
                  : locale === "en"
                    ? "Edit Post / News"
                    : "వార్త సవరణ"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveItem}
              className="p-5 space-y-4 max-h-[80vh] overflow-y-auto text-sm"
            >
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Headline / Title *" : "శీర్షిక *"}
                </label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Category Badge" : "వర్గం బ్యాడ్జ్"}
                  </label>
                  <input
                    type="text"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Region Scope" : "ప్రాంతం"}
                  </label>
                  <RegionSelect
                    value={editing.region ?? "central"}
                    onChange={(r) => setEditing({ ...editing, region: r })}
                    locale={locale}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Date" : "తేదీ"}
                  </label>
                  <input
                    type="text"
                    value={editing.date}
                    onChange={(e) =>
                      setEditing({ ...editing, date: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Author / Desk" : "రచయిత / విభాగం"}
                  </label>
                  <input
                    type="text"
                    value={editing.author ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, author: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <label className="flex items-center gap-2 pt-4 text-xs font-bold text-[#0747a6] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.featured)}
                    onChange={(e) =>
                      setEditing({ ...editing, featured: e.target.checked })
                    }
                    className="size-4 accent-[#0747a6]"
                  />
                  <span>
                    {locale === "en"
                      ? "Show in Top News Carousel"
                      : "ప్రధాన వార్తల కరోసెల్‌లో చూపించు"}
                  </span>
                </label>
              </div>

              <AdminMediaUploader
                label={locale === "en" ? "Post Cover Photo" : "పోస్ట్ ఫోటో అప్‌లోడ్"}
                value={editing.image}
                onChange={(url) => setEditing({ ...editing, image: url })}
                accept="image/jpeg,image/png,image/webp,image/gif"
                locale={locale}
              />

              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Short Excerpt *" : "సంక్షిప్త వివరణ *"}
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.excerpt}
                  onChange={(e) =>
                    setEditing({ ...editing, excerpt: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en"
                    ? "Full Article Paragraphs (Separate paragraphs with a blank line)"
                    : "పూర్తి వార్తా పేరాలు (ప్రతి పేరాకు మధ్య ఖాళీ లైన్ ఉంచండి)"}
                </label>
                <textarea
                  rows={5}
                  value={editing.body.join("\n\n")}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      body: e.target.value.split(/\n\s*\n/),
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Save className="size-3.5" />
                  <span>{locale === "en" ? "Publish Post" : "సేవ్ & ప్రచురించండి"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function SchemesEditor({
  items,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: ListEditorCommonProps & { items: GovernmentSchemeItem[] }) {
  const [editing, setEditing] = useState<GovernmentSchemeItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (!editing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editing]);

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: `gs-${Date.now()}`,
      region: "central",
      category: "welfare",
      prefix: locale === "en" ? "SCHEME:" : "పథకం:",
      headline: "",
      notificationNo: `Circular No. MM/${new Date().getFullYear()}`,
      publishedDate: new Date().toLocaleDateString("en-GB"),
      department:
        locale === "en"
          ? "Scheduled Castes Development Dept"
          : "ఎస్సీ అభివృద్ధి శాఖ",
      eligibility: "",
      benefitSummary: "",
      requiredDocs: [locale === "en" ? "Aadhaar & Caste Certificate" : "ఆధార్ & కుల ధృవీకరణ పత్రం"],
      officialUrl: "https://telanganaepass.cgg.gov.in/",
      officialPortalLabel:
        locale === "en" ? "Open Official Portal" : "అధికారిక పోర్టల్",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.headline.trim()) return;
    const cleaned: GovernmentSchemeItem = {
      ...editing,
      headline: editing.headline.trim(),
      requiredDocs: editing.requiredDocs.map((d) => d.trim()).filter(Boolean),
    };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "governmentSchemes",
      next,
      locale === "en" ? "Government scheme saved!" : "ప్రభుత్వ పథకం సేవ్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Government Welfare Schemes (${items.length})`
              : `ప్రభుత్వ సంక్షేమ పథకాలు (${items.length})`}
          </h2>
          <p className="text-xs text-slate-500">
            {locale === "en"
              ? "Add, edit, or delete schemes appearing in the Government Announcements board."
              : "ప్రభుత్వ పథకాల నోటీసు బోర్డులోని పథకాలను జోడించండి, సవరించండి లేదా తొలగించండి."}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (
                window.confirm(
                  locale === "en"
                    ? "Reset all welfare schemes to default?"
                    : "ప్రభుత్వ పథకాలను డిఫాల్ట్‌కు మార్చాలా?",
                )
              ) {
                void onResetSection(
                  "governmentSchemes",
                  locale === "en" ? "Schemes reset." : "పథకాలు డిఫాల్ట్‌కు మారాయి.",
                );
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            <span>{locale === "en" ? "Add Scheme" : "కొత్త పథకం"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((scheme) => (
          <div
            key={scheme.id}
            className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <span className="rounded bg-[#0747a6] px-2 py-0.5 text-white">
                  {scheme.region}
                </span>
                <span className="rounded bg-[#ffcb05] px-2 py-0.5 text-[#1a232c]">
                  {scheme.category}
                </span>
                <span className="text-slate-500">{scheme.notificationNo}</span>
              </div>
              <h3 className="text-sm font-bold text-[#1a232c] line-clamp-1">
                {scheme.headline}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-1">
                {scheme.department} • {scheme.benefitSummary}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing(scheme);
                }}
                className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Edit3 className="size-3.5" />
                <span>{locale === "en" ? "Edit" : "సవరించు"}</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  if (
                    window.confirm(
                      locale === "en"
                        ? `Delete scheme "${scheme.headline}"?`
                        : `"${scheme.headline}" పథకాన్ని తొలగించాలా?`,
                    )
                  ) {
                    void onSaveSection(
                      "governmentSchemes",
                      items.filter((x) => x.id !== scheme.id),
                      locale === "en" ? "Scheme deleted." : "పథకం తొలగించబడింది.",
                    );
                  }
                }}
                className="inline-flex items-center gap-1 rounded bg-[#d71920] disabled:opacity-60 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>{locale === "en" ? "Delete" : "తొలగించు"}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNew
                  ? locale === "en"
                    ? "Add Welfare Scheme"
                    : "కొత్త సంక్షేమ పథకం"
                  : locale === "en"
                    ? "Edit Scheme"
                    : "పథకం సవరణ"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer">
                <X className="size-5" />
              </button>
            </div>
            <form
              onSubmit={handleSave}
              className="p-5 space-y-3.5 max-h-[80vh] overflow-y-auto text-xs sm:text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Prefix Label" : "ప్రారంభ లేబుల్"}
                  </label>
                  <input
                    type="text"
                    value={editing.prefix}
                    onChange={(e) =>
                      setEditing({ ...editing, prefix: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Scheme Headline *" : "పథకం శీర్షిక *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.headline}
                    onChange={(e) =>
                      setEditing({ ...editing, headline: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Region" : "రాష్ట్రం / ప్రాంతం"}
                  </label>
                  <RegionSelect
                    value={editing.region}
                    onChange={(r) => setEditing({ ...editing, region: r })}
                    locale={locale}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Category" : "వర్గం"}
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as GovernmentSchemeCategory,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                  >
                    <option value="education">Education</option>
                    <option value="employment">Employment / Loans</option>
                    <option value="housing">Housing</option>
                    <option value="welfare">Welfare</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Published Date" : "ప్రచురణ తేదీ"}
                  </label>
                  <input
                    type="text"
                    value={editing.publishedDate}
                    onChange={(e) =>
                      setEditing({ ...editing, publishedDate: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Department *" : "శాఖ పేరు *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.department}
                    onChange={(e) =>
                      setEditing({ ...editing, department: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Notification No." : "నోటిఫికేషన్ నంబరు"}
                  </label>
                  <input
                    type="text"
                    value={editing.notificationNo}
                    onChange={(e) =>
                      setEditing({ ...editing, notificationNo: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Eligibility *" : "అర్హతలు *"}
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.eligibility}
                  onChange={(e) =>
                    setEditing({ ...editing, eligibility: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en" ? "Benefit Summary *" : "ప్రయోజన వివరాలు *"}
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.benefitSummary}
                  onChange={(e) =>
                    setEditing({ ...editing, benefitSummary: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  {locale === "en"
                    ? "Required Documents (One per line)"
                    : "కావాల్సిన పత్రాలు (ఒక్కో లైన్‌లో ఒకటి)"}
                </label>
                <textarea
                  rows={3}
                  value={editing.requiredDocs.join("\n")}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      requiredDocs: e.target.value.split("\n"),
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Official URL" : "అధికారిక వెబ్‌సైట్ లింక్"}
                  </label>
                  <input
                    type="text"
                    value={editing.officialUrl}
                    onChange={(e) =>
                      setEditing({ ...editing, officialUrl: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {locale === "en" ? "Button Label" : "బటన్ శీర్షిక"}
                  </label>
                  <input
                    type="text"
                    value={editing.officialPortalLabel}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        officialPortalLabel: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] hover:bg-[#018141] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save Scheme" : "పథకాన్ని సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function InitiativesEditor({
  items,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: ListEditorCommonProps & { items: RegionalInitiativeItem[] }) {
  const [editing, setEditing] = useState<RegionalInitiativeItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (!editing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editing]);

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: `init-${Date.now()}`,
      region: "central",
      category: "program",
      title: "",
      subtitle: "",
      description: "",
      locationOrScope: locale === "en" ? "Telangana & Andhra Pradesh" : "తెలంగాణ & ఆంధ్రప్రదేశ్",
      scheduleOrBenefit: locale === "en" ? "Open Now" : "నమోదు కొనసాగుతోంది",
      href: "/membership",
      ctaLabel: locale === "en" ? "View Details" : "వివరాలు చూడండి",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const cleaned = { ...editing, title: editing.title.trim() };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "regionalInitiatives",
      next,
      locale === "en" ? "Initiative saved!" : "కార్యక్రమం సేవ్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Programs, Events & Initiatives (${items.length})`
              : `కార్యక్రమాలు, సభలు & విభాగాలు (${items.length})`}
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (
                window.confirm(
                  locale === "en"
                    ? "Reset programs and events to default?"
                    : "కార్యక్రమాలను డిఫాల్ట్‌కు మార్చాలా?",
                )
              ) {
                void onResetSection(
                  "regionalInitiatives",
                  locale === "en" ? "Initiatives reset." : "కార్యక్రమాలు డిఫాల్ట్‌కు మారాయి.",
                );
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            <span>{locale === "en" ? "Add Program / Event" : "కొత్త కార్యక్రమం"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <span className="rounded bg-[#0747a6] px-2 py-0.5 text-white">
                  {item.region}
                </span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[#018141]">
                  {item.category}
                </span>
              </div>
              <h3 className="text-sm font-bold text-[#1a232c] line-clamp-1">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-1">{item.description}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing(item);
                }}
                className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Edit3 className="size-3.5" />
                <span>{locale === "en" ? "Edit" : "సవరించు"}</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  if (
                    window.confirm(
                      locale === "en"
                        ? `Delete program "${item.title}"?`
                        : `"${item.title}" కార్యక్రమాన్ని తొలగించాలా?`,
                    )
                  ) {
                    void onSaveSection(
                      "regionalInitiatives",
                      items.filter((x) => x.id !== item.id),
                      locale === "en" ? "Initiative deleted." : "కార్యక్రమం తొలగించబడింది.",
                    );
                  }
                }}
                className="inline-flex items-center gap-1 rounded bg-[#d71920] disabled:opacity-60 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>{locale === "en" ? "Delete" : "తొలగించు"}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNew
                  ? locale === "en"
                    ? "Add Program / Event"
                    : "కొత్త కార్యక్రమం"
                  : locale === "en"
                    ? "Edit Program / Event"
                    : "కార్యక్రమ సవరణ"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="cursor-pointer">
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">
                  {locale === "en" ? "Title *" : "శీర్షిక *"}
                </label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editing.region}
                    onChange={(r) => setEditing({ ...editing, region: r })}
                    locale={locale}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Category</label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as InitiativeCategory,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold"
                  >
                    <option value="program">Program</option>
                    <option value="event">Event</option>
                    <option value="scheme">Scheme</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Subtitle</label>
                <input
                  type="text"
                  value={editing.subtitle}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Location / Scope</label>
                  <input
                    type="text"
                    value={editing.locationOrScope}
                    onChange={(e) =>
                      setEditing({ ...editing, locationOrScope: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Schedule / Benefit</label>
                  <input
                    type="text"
                    value={editing.scheduleOrBenefit}
                    onChange={(e) =>
                      setEditing({ ...editing, scheduleOrBenefit: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Link Route (href)</label>
                  <input
                    type="text"
                    value={editing.href}
                    onChange={(e) => setEditing({ ...editing, href: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">CTA Label</label>
                  <input
                    type="text"
                    value={editing.ctaLabel}
                    onChange={(e) =>
                      setEditing({ ...editing, ctaLabel: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save" : "సేవ్"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function BannersAndTickerEditor({
  heroSlides,
  tickerHeadlines,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: ListEditorCommonProps & {
  heroSlides: HeroSlideItem[];
  tickerHeadlines: TickerHeadlineItem[];
}) {
  const [editingBanner, setEditingBanner] = useState<HeroSlideItem | null>(null);
  const [isNewBanner, setIsNewBanner] = useState(false);

  const [newTickerLabel, setNewTickerLabel] = useState("");
  const [newTickerHref, setNewTickerHref] = useState("/#news-bulletins");
  const [newTickerRegion, setNewTickerRegion] = useState<PortalRegion>("central");

  useEffect(() => {
    if (!editingBanner) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditingBanner(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editingBanner]);

  const handleSaveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner || !editingBanner.title.trim() || !editingBanner.image.trim()) {
      return;
    }
    const next = isNewBanner
      ? [editingBanner, ...heroSlides]
      : heroSlides.map((b) => (b.id === editingBanner.id ? editingBanner : b));
    const ok = await onSaveSection(
      "heroSlides",
      next,
      locale === "en" ? "Hero banner saved!" : "బ్యానర్ సేవ్ చేయబడింది!",
    );
    if (ok) setEditingBanner(null);
  };

  const handleAddTicker = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTickerLabel.trim()) return;
    const next: TickerHeadlineItem[] = [
      {
        id: `t-${Date.now()}`,
        label: newTickerLabel.trim(),
        href: newTickerHref.trim() || "/#news-bulletins",
        region: newTickerRegion,
      },
      ...tickerHeadlines,
    ];
    const ok = await onSaveSection(
      "tickerHeadlines",
      next,
      locale === "en" ? "Ticker announcement added!" : "తాజా వార్త జోడించబడింది!",
    );
    if (ok) setNewTickerLabel("");
  };

  return (
    <div className="space-y-8">
      {/* Hero Banners */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Hero Slideshow Banners (${heroSlides.length})`
              : `ప్రధాన స్లైడ్ బ్యానర్లు (${heroSlides.length})`}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                if (
                  window.confirm(
                    locale === "en"
                      ? "Reset hero banners to default?"
                      : "బ్యానర్లను డిఫాల్ట్‌కు మార్చాలా?",
                  )
                ) {
                  void onResetSection(
                    "heroSlides",
                    locale === "en" ? "Banners reset." : "బ్యానర్లు డిఫాల్ట్‌కు మారాయి.",
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNewBanner(true);
                setEditingBanner({
                  id: `banner-${Date.now()}`,
                  title: "",
                  image: SITE_ASSETS.heroBannerPrimary,
                  href: "/membership",
                  region: "central",
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="size-4" />
              <span>{locale === "en" ? "Upload Banner" : "కొత్త బ్యానర్"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {heroSlides.map((slide) => (
            <div
              key={slide.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                width={640}
                height={240}
                className="w-full h-36 object-contain bg-[#071530]"
              />
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1a232c] truncate">
                    {slide.title}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {slide.region ?? "central"} • {slide.href}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewBanner(false);
                      setEditingBanner(slide);
                    }}
                    className="rounded bg-[#0747a6] p-1.5 text-white cursor-pointer"
                  >
                    <Edit3 className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      if (
                        window.confirm(
                          locale === "en"
                            ? `Delete hero banner "${slide.title}"?`
                            : `"${slide.title}" బ్యానర్‌ను తొలగించాలా?`,
                        )
                      ) {
                        void onSaveSection(
                          "heroSlides",
                          heroSlides.filter((s) => s.id !== slide.id),
                          locale === "en" ? "Banner deleted." : "బ్యానర్ తొలగించబడింది.",
                        );
                      }
                    }}
                    className="rounded bg-[#d71920] disabled:opacity-60 p-1.5 text-white cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Breaking News Ticker */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#0747a6]">
            {locale === "en"
              ? "Breaking News Ticker Bar"
              : "తాజా వార్తల స్క్రోలింగ్ బార్"}
          </h3>
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (
                window.confirm(
                  locale === "en"
                    ? "Reset ticker announcements to default?"
                    : "తాజా వార్తల టిక్కర్‌ను డిఫాల్ట్‌కు మార్చాలా?",
                )
              ) {
                void onResetSection(
                  "tickerHeadlines",
                  locale === "en" ? "Ticker reset." : "టిక్కర్ డిఫాల్ట్‌కు మారింది.",
                );
              }
            }}
            className="inline-flex items-center gap-1 rounded border border-slate-300 disabled:opacity-60 px-2.5 py-1 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="size-3" />
            <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
          </button>
        </div>

        <form onSubmit={handleAddTicker} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={newTickerLabel}
            onChange={(e) => setNewTickerLabel(e.target.value)}
            placeholder={
              locale === "en"
                ? "New breaking news text..."
                : "కొత్త బ్రేకింగ్ న్యూస్ వాక్యం..."
            }
            className="sm:col-span-5 rounded-lg border border-slate-300 px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={newTickerHref}
            onChange={(e) => setNewTickerHref(e.target.value)}
            placeholder="/#news-bulletins"
            className="sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
          />
          <div className="sm:col-span-2">
            <RegionSelect
              value={newTickerRegion}
              onChange={(r) => setNewTickerRegion(r)}
              locale={locale}
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="sm:col-span-2 rounded-lg bg-[#018141] disabled:opacity-60 px-3 py-2 text-xs font-bold text-white cursor-pointer"
          >
            {locale === "en" ? "Add Line" : "జోడించు"}
          </button>
        </form>

        <div className="divide-y divide-slate-100">
          {tickerHeadlines.map((tItem) => (
            <div
              key={tItem.id}
              className="py-2.5 flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0 flex items-center gap-2">
                <span className="rounded bg-[#e5f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0747a6] shrink-0">
                  {tItem.region ?? "central"}
                </span>
                <span className="font-medium text-slate-800 truncate">{tItem.label}</span>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  if (
                    window.confirm(
                      locale === "en"
                        ? "Remove this ticker line?"
                        : "ఈ బ్రేకింగ్ న్యూస్ వాక్యాన్ని తొలగించాలా?",
                    )
                  ) {
                    void onSaveSection(
                      "tickerHeadlines",
                      tickerHeadlines.filter((x) => x.id !== tItem.id),
                      locale === "en" ? "Ticker line removed." : "వాక్యం తొలగించబడింది.",
                    );
                  }
                }}
                className="rounded bg-[#d71920] disabled:opacity-60 p-1.5 text-white shrink-0 cursor-pointer"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {editingBanner && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingBanner(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNewBanner
                  ? locale === "en"
                    ? "Upload Hero Banner"
                    : "కొత్త బ్యానర్ అప్‌లోడ్"
                  : locale === "en"
                    ? "Edit Hero Banner"
                    : "బ్యానర్ సవరణ"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingBanner(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSaveBanner} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingBanner.title}
                  onChange={(e) =>
                    setEditingBanner({ ...editingBanner, title: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <AdminMediaUploader
                label={locale === "en" ? "Banner Image *" : "బ్యానర్ చిత్రం *"}
                value={editingBanner.image}
                onChange={(url) =>
                  setEditingBanner({ ...editingBanner, image: url })
                }
                accept="image/jpeg,image/png,image/webp,image/gif"
                locale={locale}
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editingBanner.region ?? "central"}
                    onChange={(r) =>
                      setEditingBanner({ ...editingBanner, region: r })
                    }
                    locale={locale}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Target URL</label>
                  <input
                    type="text"
                    value={editingBanner.href}
                    onChange={(e) =>
                      setEditingBanner({ ...editingBanner, href: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingBanner(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save Banner" : "బ్యానర్ సేవ్"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function LeadersAndDistrictsEditor({
  keyLeaders,
  importantPersons,
  districtPresidents,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: ListEditorCommonProps & {
  keyLeaders: KeyLeader[];
  importantPersons: KeyLeader[];
  districtPresidents: DistrictPresident[];
}) {
  const [editingLeader, setEditingLeader] = useState<KeyLeader | null>(null);
  const [editingLeaderSection, setEditingLeaderSection] = useState<"keyLeaders" | "importantPersons">("keyLeaders");
  const [isNewLeader, setIsNewLeader] = useState(false);

  const [editingDistrict, setEditingDistrict] =
    useState<DistrictPresident | null>(null);
  const [isNewDistrict, setIsNewDistrict] = useState(false);

  useEffect(() => {
    if (!editingLeader && !editingDistrict) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEditingLeader(null);
        setEditingDistrict(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editingLeader, editingDistrict]);

  const handleSaveLeader = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeader || !editingLeader.name.trim()) return;
    const targetList =
      editingLeaderSection === "importantPersons" ? importantPersons : keyLeaders;
    const next = isNewLeader
      ? [...targetList, editingLeader]
      : targetList.map((l) => (l.id === editingLeader.id ? editingLeader : l));
    const ok = await onSaveSection(
      editingLeaderSection,
      next,
      locale === "en" ? "Leader saved!" : "నాయకుని వివరాలు సేవ్ చేయబడ్డాయి!",
    );
    if (ok) setEditingLeader(null);
  };

  const handleSaveDistrict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDistrict || !editingDistrict.name.trim()) return;
    const next = isNewDistrict
      ? [...districtPresidents, editingDistrict]
      : districtPresidents.map((d) =>
          d.id === editingDistrict.id ? editingDistrict : d,
        );
    const ok = await onSaveSection(
      "districtPresidents",
      next,
      locale === "en" ? "District president saved!" : "జిల్లా అధ్యక్షుడు సేవ్ చేయబడ్డారు!",
    );
    if (ok) setEditingDistrict(null);
  };

  const leaderSections: Array<{
    section: "keyLeaders" | "importantPersons";
    list: KeyLeader[];
    headingEn: string;
    headingTe: string;
    resetConfirmEn: string;
    resetConfirmTe: string;
    addLabelEn: string;
    addLabelTe: string;
  }> = [
    {
      section: "keyLeaders",
      list: keyLeaders,
      headingEn: `Key Leaders (${keyLeaders.length})`,
      headingTe: `ప్రధాన నాయకులు (${keyLeaders.length})`,
      resetConfirmEn: "Reset key leaders to default?",
      resetConfirmTe: "ప్రధాన నాయకులను డిఫాల్ట్‌కు మార్చాలా?",
      addLabelEn: "Add Key Leader",
      addLabelTe: "కొత్త ప్రధాన నాయకుడు",
    },
    {
      section: "importantPersons",
      list: importantPersons,
      headingEn: `Important Persons / Wing Leaders (${importantPersons.length})`,
      headingTe: `ముఖ్య నాయకులు & విభాగాల అధ్యక్షులు (${importantPersons.length})`,
      resetConfirmEn: "Reset important persons to default?",
      resetConfirmTe: "ముఖ్య నాయకులను డిఫాల్ట్‌కు మార్చాలా?",
      addLabelEn: "Add Important Person",
      addLabelTe: "కొత్త ముఖ్య నాయకుడు",
    },
  ];

  return (
    <div className="space-y-8">
      {leaderSections.map((group) => (
        <div key={group.section} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#0747a6]">
              {locale === "en" ? group.headingEn : group.headingTe}
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  if (
                    window.confirm(
                      locale === "en" ? group.resetConfirmEn : group.resetConfirmTe,
                    )
                  ) {
                    void onResetSection(
                      group.section,
                      locale === "en" ? "Leaders reset." : "నాయకులు డిఫాల్ట్‌కు మారారు.",
                    );
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsNewLeader(true);
                  setEditingLeaderSection(group.section);
                  setEditingLeader({
                    id: `leader-${Date.now()}`,
                    name: "",
                    role: "",
                    shortRole: "",
                    image: "",
                    snippet: "",
                    cardSummary: "",
                    location: "",
                    phone: "+91 63039 77720",
                    email: "info@malamahanadu.org",
                    region: "central",
                    modalSections: [],
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                <Plus className="size-4" />
                <span>{locale === "en" ? group.addLabelEn : group.addLabelTe}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {group.list.map((leader, idx) => (
              <div
                key={leader.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {leader.image ? (
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      width={96}
                      height={96}
                      className="size-12 rounded-full object-cover object-top bg-slate-100 shrink-0"
                    />
                  ) : (
                    <div className="size-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                      <User className="size-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#1a232c] truncate">
                      {leader.name}
                    </p>
                    <p className="text-xs text-[#0747a6] truncate">{leader.shortRole}</p>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0 || saving}
                    onClick={() =>
                      void onSaveSection(
                        group.section,
                        reorderList(group.list, idx, -1),
                        locale === "en" ? "Leader order updated." : "నాయకుల క్రమం మార్చబడింది.",
                      )
                    }
                    className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    title="Move Up"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === group.list.length - 1 || saving}
                    onClick={() =>
                      void onSaveSection(
                        group.section,
                        reorderList(group.list, idx, 1),
                        locale === "en" ? "Leader order updated." : "నాయకుల క్రమం మార్చబడింది.",
                      )
                    }
                    className="rounded border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    title="Move Down"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewLeader(false);
                      setEditingLeaderSection(group.section);
                      setEditingLeader(leader);
                    }}
                    className="rounded bg-[#0747a6] p-1.5 text-white cursor-pointer"
                  >
                    <Edit3 className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      if (
                        window.confirm(
                          locale === "en"
                            ? `Remove leader "${leader.name}"?`
                            : `"${leader.name}" నాయకుడిని తొలగించాలా?`,
                        )
                      ) {
                        void onSaveSection(
                          group.section,
                          group.list.filter((x) => x.id !== leader.id),
                          locale === "en" ? "Leader removed." : "నాయకుడు తొలగించబడ్డారు.",
                        );
                      }
                    }}
                    className="rounded bg-[#d71920] disabled:opacity-60 p-1.5 text-white cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* District Presidents */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `District Presidents (${districtPresidents.length})`
              : `జిల్లా అధ్యక్షులు (${districtPresidents.length})`}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                if (
                  window.confirm(
                    locale === "en"
                      ? "Reset district presidents list to default?"
                      : "జిల్లా అధ్యక్షుల జాబితాను డిఫాల్ట్‌కు మార్చాలా?",
                  )
                ) {
                  void onResetSection(
                    "districtPresidents",
                    locale === "en" ? "District list reset." : "జిల్లా జాబితా రీసెట్ అయింది.",
                  );
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 disabled:opacity-60 bg-white px-3 py-2 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNewDistrict(true);
                setEditingDistrict({
                  id: `dp-${Date.now()}`,
                  name: "",
                  role:
                    locale === "en" ? "District President" : "జిల్లా అధ్యక్షుడు",
                  district: "",
                  location: "",
                  phone: "",
                  email: "info@malamahanadu.org",
                  region: "telangana",
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="size-4" />
              <span>{locale === "en" ? "Add District President" : "జిల్లా అధ్యక్షుని జోడింపు"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {districtPresidents.length === 0 ? (
            <p className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">
              {locale === "en"
                ? "No district presidents listed yet. Click Add District President above."
                : "జిల్లా అధ్యక్షుల వివరాలు ఇంకా జోడించబడలేదు."}
            </p>
          ) : (
            districtPresidents.map((dp) => (
              <div
                key={dp.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1a232c] truncate">
                    {dp.name} — {dp.district}
                  </p>
                  <p className="text-xs text-slate-500">
                    {dp.role} • {dp.phone}
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewDistrict(false);
                      setEditingDistrict(dp);
                    }}
                    className="rounded bg-[#0747a6] p-1.5 text-white cursor-pointer"
                  >
                    <Edit3 className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      if (
                        window.confirm(
                          locale === "en"
                            ? `Remove "${dp.name}"?`
                            : `"${dp.name}" ను తొలగించాలా?`,
                        )
                      ) {
                        void onSaveSection(
                          "districtPresidents",
                          districtPresidents.filter((x) => x.id !== dp.id),
                          locale === "en" ? "Removed." : "తొలగించబడింది.",
                        );
                      }
                    }}
                    className="rounded bg-[#d71920] disabled:opacity-60 p-1.5 text-white cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {editingLeader && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingLeader(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNewLeader ? "Add Leader" : "Edit Leader"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingLeader(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSaveLeader} className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={editingLeader.name}
                    onChange={(e) =>
                      setEditingLeader({ ...editingLeader, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Short Role *</label>
                  <input
                    type="text"
                    required
                    value={editingLeader.shortRole}
                    onChange={(e) =>
                      setEditingLeader({
                        ...editingLeader,
                        shortRole: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Full Title *</label>
                <input
                  type="text"
                  required
                  value={editingLeader.role}
                  onChange={(e) =>
                    setEditingLeader({ ...editingLeader, role: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <AdminMediaUploader
                label="Portrait Photo (Optional)"
                value={editingLeader.image}
                onChange={(url) =>
                  setEditingLeader({ ...editingLeader, image: url })
                }
                accept="image/jpeg,image/png,image/webp,image/gif"
                locale={locale}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editingLeader.region ?? "central"}
                    onChange={(r) =>
                      setEditingLeader({ ...editingLeader, region: r })
                    }
                    locale={locale}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingLeader.phone ?? ""}
                    onChange={(e) =>
                      setEditingLeader({ ...editingLeader, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Location</label>
                  <input
                    type="text"
                    value={editingLeader.location ?? ""}
                    onChange={(e) =>
                      setEditingLeader({
                        ...editingLeader,
                        location: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Summary Bio *</label>
                <textarea
                  rows={3}
                  required
                  value={editingLeader.snippet}
                  onChange={(e) =>
                    setEditingLeader({ ...editingLeader, snippet: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Card Highlight Summary" : "కార్డు హైలైట్ సారాంశం"}
                  </label>
                  <input
                    type="text"
                    value={editingLeader.cardSummary ?? ""}
                    onChange={(e) =>
                      setEditingLeader({ ...editingLeader, cardSummary: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Email" : "ఇమెయిల్"}
                  </label>
                  <input
                    type="email"
                    value={editingLeader.email ?? ""}
                    onChange={(e) =>
                      setEditingLeader({ ...editingLeader, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingLeader(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={cn(
                    "rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer",
                  )}
                >
                  {locale === "en" ? "Save Leader" : "సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingDistrict && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingDistrict(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNewDistrict ? "Add District President" : "Edit District President"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingDistrict(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSaveDistrict} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={editingDistrict.name}
                  onChange={(e) =>
                    setEditingDistrict({ ...editingDistrict, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={editingDistrict.district}
                    onChange={(e) =>
                      setEditingDistrict({
                        ...editingDistrict,
                        district: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editingDistrict.region ?? "telangana"}
                    onChange={(r) =>
                      setEditingDistrict({ ...editingDistrict, region: r })
                    }
                    locale={locale}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Phone *</label>
                  <input
                    type="text"
                    required
                    value={editingDistrict.phone}
                    onChange={(e) =>
                      setEditingDistrict({ ...editingDistrict, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Location / City</label>
                  <input
                    type="text"
                    value={editingDistrict.location}
                    onChange={(e) =>
                      setEditingDistrict({
                        ...editingDistrict,
                        location: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Role / Designation *" : "హోదా / బాధ్యత *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={editingDistrict.role}
                    onChange={(e) =>
                      setEditingDistrict({ ...editingDistrict, role: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Email" : "ఇమెయిల్"}
                  </label>
                  <input
                    type="email"
                    value={editingDistrict.email}
                    onChange={(e) =>
                      setEditingDistrict({ ...editingDistrict, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingDistrict(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save" : "సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
