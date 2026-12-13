"use client";

import Image from "next/image";

import React, { useEffect, useState } from "react";
import {
  ClipboardList,
  Edit3,
  ExternalLink,
  Megaphone,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Vote,
  X,
} from "lucide-react";
import { AdminMediaUploader } from "@/components/sites/malamahanadu/AdminMediaUploader";
import {
  resetOrClearAdminPoll,
  saveAdminPollConfig,
  usePollConfig,
} from "@/lib/malamahanadu-store";
import type {
  AdBannerItem,
  CmsSectionKey,
  GoogleFormItem,
  PortalLocale,
  PortalRegion,
} from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

interface CmsSaveCallbacks {
  locale: PortalLocale;
  saving: boolean;
  onSaveSection: <T>(section: CmsSectionKey, nextData: T, msg: string) => Promise<boolean>;
  onResetSection: (section: CmsSectionKey, msg: string) => Promise<void>;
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

export function GoogleFormsEditor({
  items,
  locale,
  saving,
  onSaveSection,
}: CmsSaveCallbacks & { items: GoogleFormItem[] }) {
  const [editing, setEditing] = useState<GoogleFormItem | null>(null);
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
      id: `gf-${Date.now()}`,
      title: "",
      badge: locale === "en" ? "Google Form" : "గూగుల్ ఫారమ్",
      description: "",
      formUrl: "",
      region: "central",
      active: true,
      ctaLabel: locale === "en" ? "Open Full Form" : "ఫారమ్ తెరవండి",
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim() || !editing.formUrl.trim()) return;
    const cleaned = {
      ...editing,
      title: editing.title.trim(),
      formUrl: editing.formUrl.trim(),
    };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "googleForms",
      next,
      locale === "en" ? "Google Form published!" : "గూగుల్ ఫారమ్ పబ్లిష్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Google Forms & Surveys (${items.length})`
              : `గూగుల్ ఫారమ్‌లు & సర్వేలు (${items.length})`}
          </h2>
          <p className="text-xs text-slate-500">
            {locale === "en"
              ? "Paste a full docs.google.com/forms/... link to embed inline on the homepage, or forms.gle/... for a direct action button."
              : "పూర్తి గూగుల్ ఫారమ్ లింక్ (docs.google.com/forms/...) ఇస్తే హోమ్ పేజీలోనే నేరుగా ఫారమ్ ప్రత్యక్షమవుతుంది; forms.gle లింక్‌కు డైరెక్ట్ బటన్ వస్తుంది."}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <Plus className="size-4" />
          <span>{locale === "en" ? "Post Google Form" : "గూగుల్ ఫారమ్ జోడించు"}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <ClipboardList className="size-8 text-[#0747a6]/60 mx-auto" />
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {locale === "en"
              ? "No Google Forms posted yet. Click Post Google Form above to embed a live survey or registration form."
              : "ఇంకా గూగుల్ ఫారమ్‌లు జోడించబడలేదు. కొత్త ఫారమ్ జోడించడానికి పైనున్న బటన్ క్లిక్ చేయండి."}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((form) => (
            <div
              key={form.id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                  <span
                    className={cn(
                      "rounded px-2 py-0.5",
                      form.active
                        ? "bg-emerald-100 text-[#018141]"
                        : "bg-slate-200 text-slate-600",
                    )}
                  >
                    {form.active ? "Active" : "Paused"}
                  </span>
                  <span className="rounded bg-[#e5f0ff] px-2 py-0.5 text-[#0747a6]">
                    {form.region}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1a232c]">{form.title}</h3>
                <a
                  href={form.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#0747a6] hover:underline break-all"
                >
                  <span>{form.formUrl}</span>
                  <ExternalLink className="size-3 shrink-0" />
                </a>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(form);
                  }}
                  className="rounded bg-[#0747a6] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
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
                          ? `Delete Google Form "${form.title}"?`
                          : `"${form.title}" గూగుల్ ఫారమ్‌ను తొలగించాలా?`,
                      )
                    ) {
                      void onSaveSection(
                        "googleForms",
                        items.filter((x) => x.id !== form.id),
                        locale === "en" ? "Google Form deleted." : "ఫారమ్ తొలగించబడింది.",
                      );
                    }
                  }}
                  className="rounded bg-[#d71920] disabled:opacity-60 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNew
                  ? locale === "en"
                    ? "Post New Google Form"
                    : "కొత్త గూగుల్ ఫారమ్"
                  : locale === "en"
                    ? "Edit Google Form"
                    : "గూగుల్ ఫారమ్ సవరణ"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold mb-1">
                  {locale === "en" ? "Form Title *" : "ఫారమ్ శీర్షిక *"}
                </label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                  placeholder="e.g. Student Scholarship & Coaching Survey 2026"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">
                  {locale === "en" ? "Google Form URL *" : "గూగుల్ ఫారమ్ లింక్ *"}
                </label>
                <input
                  type="url"
                  required
                  value={editing.formUrl}
                  onChange={(e) =>
                    setEditing({ ...editing, formUrl: e.target.value })
                  }
                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Badge Label</label>
                  <input
                    type="text"
                    value={editing.badge}
                    onChange={(e) =>
                      setEditing({ ...editing, badge: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editing.region}
                    onChange={(r) => setEditing({ ...editing, region: r })}
                    locale={locale}
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block font-bold mb-1">Button Label</label>
                  <input
                    type="text"
                    value={editing.ctaLabel}
                    onChange={(e) =>
                      setEditing({ ...editing, ctaLabel: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <label className="flex items-center gap-2 pt-4 font-bold text-[#018141] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.active}
                    onChange={(e) =>
                      setEditing({ ...editing, active: e.target.checked })
                    }
                    className="size-4 accent-[#018141]"
                  />
                  <span>Show Active on Site</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save & Publish Form" : "సేవ్ & ప్రచురించు"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function PollAdminEditor({
  locale,
  onNotify,
}: {
  locale: PortalLocale;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const livePoll = usePollConfig();
  const [questionTe, setQuestionTe] = useState(
    livePoll.questionTe ||
      "రాబోయే 3 నెలల్లో మాల మహానాడు ఏ అంశానికి అత్యధిక ప్రాధాన్యత ఇవ్వాలి?",
  );
  const [questionEn, setQuestionEn] = useState(
    livePoll.question ||
      "Which priority should Mala Mahanadu focus on most over the next 3 months?",
  );
  const [active, setActive] = useState(
    livePoll.options.length > 0 ? livePoll.active : true,
  );
  const [options, setOptions] = useState<{ id: string; label: string; labelEn?: string }[]>(() =>
    livePoll.options.length >= 2
      ? livePoll.options.map((o) => ({ id: o.id, label: o.label, labelEn: o.labelEn }))
      : [
          { id: "opt-1", label: "విద్యార్థి స్కాలర్‌షిప్ & ఫీజు సహాయం", labelEn: "Student Scholarships & Fee Assistance" },
          { id: "opt-2", label: "నిరుద్యోగ యువతకు ఉద్యోగ & నైపుణ్య శిక్షణ", labelEn: "Youth Jobs & Skill Training" },
          { id: "opt-3", label: "గ్రామ స్థాయి ఆధార్ డేటా & ఉచిత ఇన్సూరెన్స్", labelEn: "Village Aadhaar Data & Free Insurance" },
        ],
  );
  const [resetVotes, setResetVotes] = useState(false);
  const [savingPoll, setSavingPoll] = useState(false);

  const totalVotes = livePoll.options.reduce((sum, o) => sum + o.votes, 0);

  const handleSavePoll = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = options
      .map((o, idx) => ({
        id: o.id || `opt-${idx + 1}`,
        label: o.label.trim(),
        labelEn: o.labelEn?.trim() || undefined,
      }))
      .filter((o) => o.label.length > 0);
    if (cleaned.length < 2) {
      onNotify(
        locale === "en"
          ? "Add at least 2 poll options."
          : "కనీసం 2 పోలింగ్ ఆప్షన్లు ఇవ్వండి.",
        true,
      );
      return;
    }

    setSavingPoll(true);
    try {
      await saveAdminPollConfig({
        question: questionEn.trim() || questionTe.trim(),
        questionTe: questionTe.trim() || questionEn.trim(),
        active,
        options: cleaned,
        resetVotes,
      });
      setResetVotes(false);
      onNotify(
        locale === "en"
          ? "Live opinion poll published cleanly!"
          : "ప్రజాభిప్రాయ పోలింగ్ విజయవంతంగా ప్రారంభించబడింది!",
      );
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "Failed to save poll.",
        true,
      );
    } finally {
      setSavingPoll(false);
    }
  };

  const handleResetOrClear = async (mode: "reset" | "clear") => {
    const confirmed = window.confirm(
      mode === "reset"
        ? locale === "en"
          ? "Reset all poll vote counts back to 0?"
          : "అన్ని పోలింగ్ ఓట్లను 0కు రీసెట్ చేయాలా?"
        : locale === "en"
          ? "Clear the active poll from the website?"
          : "వెబ్‌సైట్ నుండి ప్రస్తుత పోలింగ్‌ను తొలగించాలా?",
    );
    if (!confirmed) return;

    setSavingPoll(true);
    try {
      await resetOrClearAdminPoll(mode);
      if (mode === "clear") {
        setQuestionTe("");
        setQuestionEn("");
        setActive(false);
        setOptions([
          { id: "opt-1", label: "", labelEn: "" },
          { id: "opt-2", label: "", labelEn: "" },
        ]);
      }
      onNotify(
        mode === "reset"
          ? locale === "en"
            ? "All poll vote counts reset to 0."
            : "ఓట్లన్నీ 0కు రీసెట్ చేయబడ్డాయి."
          : locale === "en"
            ? "Active poll cleared from site."
            : "పోలింగ్ తొలగించబడింది.",
      );
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "Poll operation failed.",
        true,
      );
    } finally {
      setSavingPoll(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSavePoll}
        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0747a6] inline-flex items-center gap-2">
              <Vote className="size-5" />
              <span>
                {locale === "en"
                  ? "Run & Manage Live Opinion Poll"
                  : "ప్రజాభిప్రాయ పోలింగ్ నిర్వహణ"}
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              {locale === "en"
                ? "Launch a bilingual poll on the homepage, edit options anytime, or monitor live votes."
                : "హోమ్ పేజీలో తక్షణమే ప్రజాభిప్రాయ పోలింగ్ నిర్వహించి లైవ్ ఫలితాలు చూడండి."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={savingPoll}
              onClick={() => handleResetOrClear("reset")}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{locale === "en" ? "Reset Votes" : "ఓట్లు రీసెట్"}</span>
            </button>
            <button
              type="button"
              disabled={savingPoll}
              onClick={() => handleResetOrClear("clear")}
              className="inline-flex items-center gap-1 rounded-lg bg-[#d71920] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <Trash2 className="size-3.5" />
              <span>{locale === "en" ? "Clear Poll" : "పోలింగ్ తొలగించు"}</span>
            </button>
            <button
              type="submit"
              disabled={savingPoll}
              className="inline-flex items-center gap-1 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <Save className="size-3.5" />
              <span>
                {locale === "en" ? "Save & Launch Poll" : "పోలింగ్ ప్రారంభించండి"}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold mb-1">
              Telugu Poll Question *
            </label>
            <textarea
              rows={2}
              value={questionTe}
              onChange={(e) => setQuestionTe(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">
              English Poll Question *
            </label>
            <textarea
              rows={2}
              value={questionEn}
              onChange={(e) => setQuestionEn(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <label className="font-bold text-slate-700">
              {locale === "en" ? "Poll Options" : "పోలింగ్ ఆప్షన్లు"}
            </label>
            <button
              type="button"
              onClick={() =>
                setOptions([
                  ...options,
                  { id: `opt-${Date.now()}`, label: "", labelEn: "" },
                ])
              }
              className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
            >
              <Plus className="size-3" />
              <span>{locale === "en" ? "Add Option" : "ఆప్షన్ జోడించు"}</span>
            </button>
          </div>

          {options.map((opt, idx) => (
            <div key={opt.id} className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="size-6 rounded bg-slate-100 text-slate-600 font-bold inline-flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <input
                type="text"
                value={opt.label}
                onChange={(e) =>
                  setOptions(
                    options.map((item, i) =>
                      i === idx ? { ...item, label: e.target.value } : item,
                    ),
                  )
                }
                placeholder={locale === "en" ? `Option ${idx + 1} (Telugu)` : `ఆప్షన్ ${idx + 1} (తెలుగు)`}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
              />
              <input
                type="text"
                value={opt.labelEn ?? ""}
                onChange={(e) =>
                  setOptions(
                    options.map((item, i) =>
                      i === idx ? { ...item, labelEn: e.target.value } : item,
                    ),
                  )
                }
                placeholder={locale === "en" ? `Option ${idx + 1} (English - optional)` : `ఆప్షన్ ${idx + 1} (English - ఐచ్ఛికం)`}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2"
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() =>
                    setOptions(options.filter((_, i) => i !== idx))
                  }
                  className="rounded bg-red-50 text-[#d71920] p-2 cursor-pointer self-end sm:self-center"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold">
          <label className="inline-flex items-center gap-2 text-[#018141] cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="size-4 accent-[#018141]"
            />
            <span>
              {locale === "en"
                ? "Poll Open for Public Voting"
                : "ప్రజలు ఓటు వేయడానికి పోలింగ్ తెరిచి ఉంచండి"}
            </span>
          </label>
          <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={resetVotes}
              onChange={(e) => setResetVotes(e.target.checked)}
              className="size-4 accent-[#0747a6]"
            />
            <span>
              {locale === "en"
                ? "Reset votes when saving"
                : "సేవ్ చేసినప్పుడు పాత ఓట్లు రీసెట్ చేయండి"}
            </span>
          </label>
        </div>
      </form>

      {/* Live Vote Tally Monitor */}
      {livePoll.options.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0747a6]">
              {locale === "en"
                ? "Live Vote Results"
                : "ప్రస్తుత ఓటింగ్ ఫలితాలు"}
            </h3>
            <span className="rounded-full bg-[#e5f0ff] px-3 py-1 text-xs font-bold text-[#0747a6]">
              Total: {totalVotes} votes
            </span>
          </div>
          <div className="space-y-2">
            {livePoll.options.map((opt) => {
              const pct =
                totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
              return (
                <div key={opt.id} className="space-y-1 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span>{opt.label}</span>
                    <span className="text-[#0747a6]">
                      {opt.votes} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-[#0747a6] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdsEditor({
  items,
  locale,
  saving,
  onSaveSection,
}: CmsSaveCallbacks & { items: AdBannerItem[] }) {
  const [editing, setEditing] = useState<AdBannerItem | null>(null);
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
      id: `ad-${Date.now()}`,
      sponsorName: "",
      headline: "",
      description: "",
      imageUrl: "",
      linkUrl: "/membership",
      ctaLabel: locale === "en" ? "Learn More" : "వివరాలు చూడండి",
      placement: "mid_feed",
      region: "central",
      active: true,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.headline.trim()) return;
    const cleaned = { ...editing, headline: editing.headline.trim() };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "ads",
      next,
      locale === "en" ? "Advertisement published!" : "ప్రకటన (Ad) పబ్లిష్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Ads & Sponsor Banners (${items.length})`
              : `ప్రకటనలు & స్పాన్సర్ బ్యానర్లు (${items.length})`}
          </h2>
          <p className="text-xs text-slate-500">
            {locale === "en"
              ? "Upload sponsor graphics, run top or mid-page promotional banners, and pause or delete ads anytime."
              : "స్పాన్సర్ యాడ్ బ్యానర్లను అప్‌లోడ్ చేసి వెబ్‌సైట్ పైభాగంలో లేదా మధ్యలో ప్రచురించండి."}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <Plus className="size-4" />
          <span>{locale === "en" ? "Create Ad Banner" : "కొత్త యాడ్ జోడించు"}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <Megaphone className="size-8 text-[#0747a6]/60 mx-auto" />
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {locale === "en"
              ? "No ads or sponsor banners published yet."
              : "ఇంకా ప్రకటనలు లేదా స్పాన్సర్ బ్యానర్లు జోడించబడలేదు."}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((ad) => (
            <div
              key={ad.id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                {ad.imageUrl && (
                  <Image
                    src={ad.imageUrl}
                    alt={ad.headline}
                    width={192}
                    height={112}
                    className="w-24 h-14 rounded-lg object-cover bg-slate-100 shrink-0"
                  />
                )}
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                    <span
                      className={cn(
                        "rounded px-2 py-0.5",
                        ad.active
                          ? "bg-emerald-100 text-[#018141]"
                          : "bg-slate-200 text-slate-600",
                      )}
                    >
                      {ad.active ? "Active" : "Paused"}
                    </span>
                    <span className="rounded bg-[#ffcb05] px-2 py-0.5 text-[#1a232c]">
                      {ad.placement}
                    </span>
                    <span className="rounded bg-[#e5f0ff] px-2 py-0.5 text-[#0747a6]">
                      {ad.region}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1a232c] truncate">
                    {ad.headline}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">
                    {ad.sponsorName || ad.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing(ad);
                  }}
                  className="rounded bg-[#0747a6] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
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
                          ? `Delete ad banner "${ad.headline}"?`
                          : `"${ad.headline}" ప్రకటనను తొలగించాలా?`,
                      )
                    ) {
                      void onSaveSection(
                        "ads",
                        items.filter((x) => x.id !== ad.id),
                        locale === "en" ? "Ad deleted." : "ప్రకటన తొలగించబడింది.",
                      );
                    }
                  }}
                  className="rounded bg-[#d71920] disabled:opacity-60 px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl my-8"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNew
                  ? locale === "en"
                    ? "Create Ad / Sponsor Banner"
                    : "కొత్త ప్రకటన (Ad) జోడించు"
                  : locale === "en"
                    ? "Edit Ad Banner"
                    : "ప్రకటన సవరణ"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Sponsor / Brand</label>
                  <input
                    type="text"
                    value={editing.sponsorName}
                    onChange={(e) =>
                      setEditing({ ...editing, sponsorName: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Placement</label>
                  <select
                    value={editing.placement}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        placement: e.target.value as AdBannerItem["placement"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold"
                  >
                    <option value="top_banner">Top Banner (Below Hero)</option>
                    <option value="mid_feed">Mid Feed Banner</option>
                    <option value="sidebar_card">Featured Promo Spot</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Ad Headline *</label>
                <input
                  type="text"
                  required
                  value={editing.headline}
                  onChange={(e) =>
                    setEditing({ ...editing, headline: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <AdminMediaUploader
                label="Upload Ad Banner Image (Optional)"
                value={editing.imageUrl}
                onChange={(url) =>
                  setEditing({ ...editing, imageUrl: url })
                }
                accept="image/jpeg,image/png,image/webp,image/gif"
                locale={locale}
              />

              <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({ ...editing, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Click Link URL</label>
                  <input
                    type="text"
                    value={editing.linkUrl}
                    onChange={(e) =>
                      setEditing({ ...editing, linkUrl: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">CTA Button Text</label>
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

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block font-bold mb-1">Region</label>
                  <RegionSelect
                    value={editing.region}
                    onChange={(r) => setEditing({ ...editing, region: r })}
                    locale={locale}
                  />
                </div>
                <label className="flex items-center gap-2 pt-4 font-bold text-[#018141] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.active}
                    onChange={(e) =>
                      setEditing({ ...editing, active: e.target.checked })
                    }
                    className="size-4 accent-[#018141]"
                  />
                  <span>Ad Active on Website</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save & Publish Ad" : "సేవ్ & ప్రచురించు"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
