"use client";

import React, { useEffect, useState } from "react";
import { Edit3, Plus, RotateCcw, Save, Trash2, X } from "lucide-react";
import type {
  CmsSectionKey,
  CoreActivityGroup,
  DigitalMovementCharter,
  DigitalMovementSectionCard,
  KnowledgeCentreArticle,
  PortalLocale,
  VisionMissionData,
} from "@/types/malamahanadu";

interface SectionEditorProps {
  locale: PortalLocale;
  saving: boolean;
  onSaveSection: <T>(section: CmsSectionKey, nextData: T, msg: string) => Promise<boolean>;
  onResetSection: (section: CmsSectionKey, msg: string) => Promise<void>;
}

export function VisionActivitiesFaqEditor({
  visionMission,
  coreActivities,
  digitalMovement,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: SectionEditorProps & {
  visionMission: VisionMissionData;
  coreActivities: CoreActivityGroup[];
  digitalMovement: DigitalMovementCharter;
}) {
  const [vmDraft, setVmDraft] = useState<VisionMissionData>(visionMission);
  const [prevVisionMission, setPrevVisionMission] = useState<VisionMissionData>(visionMission);
  if (prevVisionMission !== visionMission) {
    setPrevVisionMission(visionMission);
    setVmDraft(visionMission);
  }
  const [actDraft, setActDraft] = useState<CoreActivityGroup[]>(coreActivities);
  const [prevCoreActivities, setPrevCoreActivities] = useState<CoreActivityGroup[]>(coreActivities);
  if (prevCoreActivities !== coreActivities) {
    setPrevCoreActivities(coreActivities);
    setActDraft(coreActivities);
  }
  const [faqModal, setFaqModal] = useState<DigitalMovementSectionCard | null>(
    null,
  );
  const [isNewFaq, setIsNewFaq] = useState(false);

  useEffect(() => {
    if (!faqModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFaqModal(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [faqModal]);

  const handleSaveVision = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSection(
      "visionMission",
      {
        ...vmDraft,
        missionPoints: vmDraft.missionPoints.map((p) => p.trim()).filter(Boolean),
      },
      locale === "en" ? "Vision & Mission updated!" : "విజన్, మిషన్ & సంక్షిప్తం సేవ్ చేయబడింది!",
    );
  };

  const handleSaveActivities = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSection(
      "coreActivities",
      actDraft.map((a) => ({
        ...a,
        bullets: a.bullets.map((b) => b.trim()).filter(Boolean),
      })),
      locale === "en" ? "Core activities saved!" : "ప్రధాన కార్యక్రమాలు సేవ్ చేయబడ్డాయి!",
    );
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqModal || !faqModal.title.trim()) return;
    const cleanedCard: DigitalMovementSectionCard = {
      ...faqModal,
      title: faqModal.title.trim(),
      points: faqModal.points.map((p) => p.trim()).filter(Boolean),
    };
    const nextCards = isNewFaq
      ? [...digitalMovement.cards, cleanedCard]
      : digitalMovement.cards.map((c) =>
          c.id === cleanedCard.id ? cleanedCard : c,
        );
    const ok = await onSaveSection(
      "digitalMovement",
      { ...digitalMovement, cards: nextCards },
      locale === "en" ? "FAQ updated!" : "ప్రశ్న & సమాధానం సేవ్ చేయబడింది!",
    );
    if (ok) setFaqModal(null);
  };

  return (
    <div className="space-y-8">
      {/* Vision, Mission, Summary */}
      <form
        onSubmit={handleSaveVision}
        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? "Vision, Mission (6 Points) & Summary"
              : "విజన్, మిషన్ (6 లక్ష్యాలు) & సంక్షిప్తం"}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                if (
                  window.confirm(
                    locale === "en"
                      ? "Reset Vision & Mission to default?"
                      : "విజన్ & మిషన్‌ను డిఫాల్ట్‌కు మార్చాలా?",
                  )
                ) {
                  void onResetSection(
                    "visionMission",
                    locale === "en" ? "Reset Vision & Mission." : "డిఫాల్ట్‌కు మార్చబడింది.",
                  );
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 disabled:opacity-60 px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <Save className="size-3.5" />
              <span>{locale === "en" ? "Save Vision & Mission" : "సేవ్ చేయండి"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold mb-1">
              {locale === "en" ? "Vision Text" : "విజన్ పాఠ్యం"}
            </label>
            <textarea
              rows={3}
              value={vmDraft.vision.description}
              onChange={(e) =>
                setVmDraft({
                  ...vmDraft,
                  vision: { ...vmDraft.vision, description: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">
              {locale === "en" ? "Mission Intro Text" : "మిషన్ పరిచయ పాఠ్యం"}
            </label>
            <textarea
              rows={3}
              value={vmDraft.mission.description}
              onChange={(e) =>
                setVmDraft({
                  ...vmDraft,
                  mission: { ...vmDraft.mission, description: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">
              {locale === "en"
                ? "Mission Bullet Points (1 per line)"
                : "మిషన్ ప్రధాన అంశాలు (లైన్‌కు ఒకటి)"}
            </label>
            <textarea
              rows={5}
              value={vmDraft.missionPoints.join("\n")}
              onChange={(e) =>
                setVmDraft({
                  ...vmDraft,
                  missionPoints: e.target.value.split("\n"),
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div className="space-y-3">
            <div>
              <label className="block font-bold mb-1">
                {locale === "en" ? "Summary Banner Text" : "సంక్షిప్త బ్యానర్ పాఠ్యం"}
              </label>
              <textarea
                rows={2}
                value={vmDraft.summaryDescription}
                onChange={(e) =>
                  setVmDraft({
                    ...vmDraft,
                    summaryDescription: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">
                {locale === "en"
                  ? "Homepage Bottom Organisation Box"
                  : "హోమ్‌పేజీ దిగువ సంస్థ వివరణ"}
              </label>
              <textarea
                rows={2}
                value={vmDraft.orgDescription}
                onChange={(e) =>
                  setVmDraft({
                    ...vmDraft,
                    orgDescription: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
          </div>
        </div>
      </form>

      {/* 8 Q&As */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#0747a6]">
              {locale === "en"
                ? `Digital Platform Q&A Accordions (${digitalMovement.cards.length})`
                : `డిజిటల్ ప్లాట్‌ఫామ్ ప్రశ్నలు & సమాధానాలు (${digitalMovement.cards.length})`}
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
                      ? "Reset Q&As to default?"
                      : "ప్రశ్నలు & సమాధానాలను డిఫాల్ట్‌కు మార్చాలా?",
                  )
                ) {
                  void onResetSection(
                    "digitalMovement",
                    locale === "en" ? "FAQ reset." : "Q&A డిఫాల్ట్‌కు మార్చబడింది.",
                  );
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 disabled:opacity-60 px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>{locale === "en" ? "Reset" : "డిఫాల్ట్"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsNewFaq(true);
                setFaqModal({
                  id: `faq-${Date.now()}`,
                  badge: `Q0${digitalMovement.cards.length + 1}`,
                  title: "",
                  subtitle: "",
                  points: [""],
                  highlightNote: "",
                  tone: "blue",
                });
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-[#018141] px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="size-4" />
              <span>{locale === "en" ? "Add Question" : "కొత్త ప్రశ్న"}</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {digitalMovement.cards.map((card) => (
            <div
              key={card.id}
              className="py-3 flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <span className="inline-block rounded bg-slate-100 px-2 py-0.5 font-bold text-[#0747a6] mr-2">
                  {card.badge}
                </span>
                <span className="font-bold text-[#1a232c]">{card.title}</span>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNewFaq(false);
                    setFaqModal(card);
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
                          ? `Delete question "${card.title}"?`
                          : `"${card.title}" ప్రశ్నను తొలగించాలా?`,
                      )
                    ) {
                      void onSaveSection(
                        "digitalMovement",
                        {
                          ...digitalMovement,
                          cards: digitalMovement.cards.filter(
                            (x) => x.id !== card.id,
                          ),
                        },
                        locale === "en" ? "FAQ deleted." : "ప్రశ్న తొలగించబడింది.",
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

      {/* Core Activities Editor */}
      <form
        onSubmit={handleSaveActivities}
        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xs"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#0747a6]">
            {locale === "en"
              ? `Core Activities (${actDraft.length})`
              : `ప్రధాన కార్యక్రమాలు (${actDraft.length})`}
          </h2>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
          >
            <Save className="size-3.5" />
            <span>{locale === "en" ? "Save Core Activities" : "కార్యక్రమాలు సేవ్"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {actDraft.map((act, idx) => (
            <div key={act.id} className="rounded-xl border border-slate-200 p-3.5 space-y-2">
              <input
                type="text"
                value={act.title}
                onChange={(e) =>
                  setActDraft(
                    actDraft.map((item, i) =>
                      i === idx ? { ...item, title: e.target.value } : item,
                    ),
                  )
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-bold"
              />
              <textarea
                rows={3}
                value={act.bullets.join("\n")}
                onChange={(e) =>
                  setActDraft(
                    actDraft.map((item, i) =>
                      i === idx
                        ? { ...item, bullets: e.target.value.split("\n") }
                        : item,
                    ),
                  )
                }
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>
          ))}
        </div>
      </form>

      {faqModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setFaqModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0747a6] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-base font-bold">
                {isNewFaq
                  ? locale === "en"
                    ? "Add Q&A"
                    : "కొత్త ప్రశ్న & సమాధానం"
                  : locale === "en"
                    ? "Edit Q&A"
                    : "ప్రశ్న & సమాధానం సవరణ"}
              </h3>
              <button
                type="button"
                onClick={() => setFaqModal(null)}
                className="cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSaveFaq} className="p-5 space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Badge" : "బ్యాడ్జ్"}
                  </label>
                  <input
                    type="text"
                    value={faqModal.badge}
                    onChange={(e) =>
                      setFaqModal({ ...faqModal, badge: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-bold mb-1">Question *</label>
                  <input
                    type="text"
                    required
                    value={faqModal.title}
                    onChange={(e) =>
                      setFaqModal({ ...faqModal, title: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Answer Lead / Subtitle</label>
                <input
                  type="text"
                  value={faqModal.subtitle ?? ""}
                  onChange={(e) =>
                    setFaqModal({ ...faqModal, subtitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">
                  Answer Bullet Points (One per line)
                </label>
                <textarea
                  rows={4}
                  value={faqModal.points.join("\n")}
                  onChange={(e) =>
                    setFaqModal({ ...faqModal, points: e.target.value.split("\n") })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Highlight Note</label>
                <input
                  type="text"
                  value={faqModal.highlightNote ?? ""}
                  onChange={(e) =>
                    setFaqModal({ ...faqModal, highlightNote: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFaqModal(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save Q&A" : "సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function KnowledgeCentreEditor({
  items,
  locale,
  saving,
  onSaveSection,
  onResetSection,
}: SectionEditorProps & { items: KnowledgeCentreArticle[] }) {
  const [editing, setEditing] = useState<KnowledgeCentreArticle | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    if (!editing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editing]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const cleaned = {
      ...editing,
      title: editing.title.trim(),
      keyPoints: editing.keyPoints.map((k) => k.trim()).filter(Boolean),
    };
    const next = isNew
      ? [cleaned, ...items]
      : items.map((x) => (x.id === cleaned.id ? cleaned : x));
    const ok = await onSaveSection(
      "knowledgeCentre",
      next,
      locale === "en" ? "Guide saved!" : "విజ్ఞాన కేంద్రం వ్యాసం సేవ్ చేయబడింది!",
    );
    if (ok) setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-[#0747a6]">
          {locale === "en"
            ? `Mala Awareness & Knowledge Centre (${items.length})`
            : `మాల అవగాహన & విజ్ఞాన కేంద్రం (${items.length})`}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              if (
                window.confirm(
                  locale === "en"
                    ? "Reset Knowledge Centre articles to default?"
                    : "విజ్ఞాన కేంద్రం వ్యాసాలను డిఫాల్ట్‌కు మార్చాలా?",
                )
              ) {
                void onResetSection(
                  "knowledgeCentre",
                  locale === "en" ? "Guides reset." : "వ్యాసాలు డిఫాల్ట్‌కు మారాయి.",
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
              setIsNew(true);
              setEditing({
                id: `kc-${Date.now()}`,
                category: "rights",
                badge: locale === "en" ? "Guide" : "మార్గదర్శి",
                title: "",
                summary: "",
                keyPoints: [""],
                actionLabel: locale === "en" ? "Seek Support" : "సహాయం పొందండి",
                actionHref: "/complaints",
              });
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="size-4" />
            <span>{locale === "en" ? "Add Article" : "కొత్త వ్యాసం"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <span className="rounded bg-[#e5f0ff] px-2 py-0.5 text-[10px] font-bold text-[#0747a6]">
                {item.badge}
              </span>
              <h3 className="text-sm font-bold text-[#1a232c] mt-1">{item.title}</h3>
              <p className="text-xs text-slate-500 line-clamp-1">{item.summary}</p>
            </div>
            <div className="flex gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsNew(false);
                  setEditing(item);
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
                        ? `Delete guide "${item.title}"?`
                        : `"${item.title}" వ్యాసాన్ని తొలగించాలా?`,
                    )
                  ) {
                    void onSaveSection(
                      "knowledgeCentre",
                      items.filter((x) => x.id !== item.id),
                      locale === "en" ? "Guide deleted." : "వ్యాసం తొలగించబడింది.",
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
                {isNew ? "Add Knowledge Article" : "Edit Knowledge Article"}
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Topic Category</label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as KnowledgeCentreArticle["category"],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-semibold"
                  >
                    <option value="rights">Rights</option>
                    <option value="education">Education</option>
                    <option value="legal">Legal &amp; Tracking</option>
                    <option value="data">Digital Data</option>
                    <option value="activities">Activities</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Badge Label</label>
                  <input
                    type="text"
                    value={editing.badge}
                    onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Key Points (One per line)</label>
                <textarea
                  rows={4}
                  value={editing.keyPoints.join("\n")}
                  onChange={(e) =>
                    setEditing({ ...editing, keyPoints: e.target.value.split("\n") })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Button Label (Optional)" : "బటన్ పేరు"}
                  </label>
                  <input
                    type="text"
                    value={editing.actionLabel ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, actionLabel: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">
                    {locale === "en" ? "Button Link" : "బటన్ లింక్"}
                  </label>
                  <input
                    type="text"
                    value={editing.actionHref ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, actionHref: e.target.value })
                    }
                    placeholder="/complaints"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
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
                  className="rounded-lg bg-[#0747a6] disabled:opacity-60 px-5 py-2 font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save Guide" : "సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
