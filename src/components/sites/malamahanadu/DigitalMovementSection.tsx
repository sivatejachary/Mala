"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Database,
  Flame,
  GraduationCap,
  Headphones,
  HeartHandshake,
  HelpCircle,
  Laptop,
  MapPinned,
  ShieldCheck,
  Target,
} from "lucide-react";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { useLocale } from "@/lib/malamahanadu-store";
import { getPortalContent } from "@/lib/malamahanadu-i18n";
import type { DigitalMovementSectionCard } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

const CARD_ICON_MAP = {
  "why-website": HelpCircle,
  "core-objectives": Target,
  "registration-method": ShieldCheck,
  "support-24x7": Headphones,
  "tg-ap-target": MapPinned,
  "free-insurance": HeartHandshake,
  "education-cell": GraduationCap,
  "modern-tech": Laptop,
} as const;

const TONE_STYLES: Record<
  DigitalMovementSectionCard["tone"],
  { border: string; badgeBg: string; iconBg: string }
> = {
  blue: {
    border: "border-l-[#0747a6]",
    badgeBg: "bg-[#e5f0ff] text-[#0747a6]",
    iconBg: "bg-[#0747a6] text-white",
  },
  gold: {
    border: "border-l-[#f59e0b]",
    badgeBg: "bg-[#ffcb05]/30 text-[#1a232c]",
    iconBg: "bg-[#ffcb05] text-[#1a232c]",
  },
  green: {
    border: "border-l-[#018141]",
    badgeBg: "bg-emerald-50 text-[#018141]",
    iconBg: "bg-[#018141] text-white",
  },
  red: {
    border: "border-l-[#d71920]",
    badgeBg: "bg-red-50 text-[#d71920]",
    iconBg: "bg-[#d71920] text-white",
  },
};

export function DigitalMovementSection() {
  const locale = useLocale();
  const charter = getPortalContent(locale).digitalMovement;
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

  const toggleQuestion = (id: string) => {
    setOpenQuestionId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="digital-movement"
      className="mx-auto max-w-[1240px] px-4 py-6 sm:py-8 space-y-6"
    >
      {/* Hero Banner Header of the Digital Data & Development Movement */}
      <div className="rounded-2xl bg-gradient-to-br from-[#1a1f37] via-[#0747a6] to-[#0b4fa2] text-white p-6 sm:p-8 shadow-lg border-b-4 border-[#ffcb05]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-9 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffcb05] px-3.5 py-1.5 text-xs font-extrabold leading-none text-[#1a232c]">
              <Database className="size-3.5 shrink-0" />
              <span>{charter.badge}</span>
            </span>

            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-white leading-tight">
              {charter.heading}
            </h2>

            <div className="space-y-2 text-sm sm:text-base text-blue-50 leading-relaxed max-w-4xl">
              <p className="font-semibold text-[#ffea75]">
                {charter.leadQuotes[0]}
              </p>
              <p>{charter.leadQuotes[1]}</p>
            </div>
          </div>

          <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end gap-3 lg:text-right">
            <div className="size-20 sm:size-24 rounded-full border-3 border-[#ffcb05] bg-white overflow-hidden shadow-md shrink-0">
              <img
                src={SITE_ASSETS.ranjithKumar}
                alt={charter.signedName}
                className="size-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-xs text-[#ffcb05] font-bold">
                {charter.signedByLabel}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                {charter.signedName}
              </p>
              <p className="text-[11px] text-blue-100 leading-snug">
                {charter.signedRoles.join(" • ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Vision + Movement Declaration & Action Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-xl border border-amber-200 bg-[#fffdf6] p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#0747a6]">
              {charter.visionHeading}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {charter.visionItems.map((vision, idx) => (
                <div
                  key={vision}
                  className="flex items-center gap-3 rounded-lg border border-amber-200/80 bg-white px-3.5 py-2.5 shadow-2xs"
                >
                  <span className="size-7 rounded-full bg-[#0747a6] text-[#ffcb05] font-extrabold text-xs inline-flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1a232c]">
                    {vision}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl bg-[#1a1f37] text-white p-5 sm:p-6 shadow-md flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffcb05]">
              <Flame className="size-4" />
              <span>
                {locale === "en"
                  ? "Historical Community Commitment"
                  : "మాల జాతి స్వయం ఆధారిత డేటా ఉద్యమం"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {charter.closingStatements.map((stmt) => (
                <div
                  key={stmt}
                  className="rounded-lg bg-white/10 border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-blue-50 flex items-start gap-2"
                >
                  <ArrowRight className="size-4 text-[#ffcb05] shrink-0 mt-0.5" />
                  <span>{stmt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs text-[#ffcb05] font-semibold">
                {charter.signedByLabel}
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                {charter.signedName}
              </p>
              <p className="text-xs text-blue-200">
                {charter.signedRoles.join(" • ")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white transition-colors"
              >
                <span>
                  {locale === "en" ? "Aadhaar Registration" : "ఆధార్ నమోదు"}
                </span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/complaints"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffcb05] hover:bg-[#f5b800] px-4 py-2 text-xs font-bold text-[#1a232c] transition-colors"
              >
                <span>
                  {locale === "en" ? "24/7 Support Desk" : "24/7 సపోర్ట్ టీమ్"}
                </span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Q&A Accordion for the 8 Questions */}
      <div
        id="digital-movement-faq"
        className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
      >
        <div className="bg-[#f4f6f9] border-b border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0747a6]">
              {charter.faqHeading ??
                (locale === "en"
                  ? "Frequently Asked Questions & Answers (8 Key Questions)"
                  : "ప్రశ్నలు & సమాధానాలు (8 ముఖ్య ప్రశ్నలు)")}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {charter.faqHint ??
                (locale === "en"
                  ? "Click any question below to view the answer"
                  : "సమాధానం చూడటానికి క్రింది ప్రశ్నపై క్లిక్ చేయండి")}
            </p>
          </div>
          <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-[#0747a6] px-3 py-1 text-xs font-bold text-white">
            {locale === "en"
              ? `${charter.cards.length} Questions`
              : `${charter.cards.length} ప్రశ్నలు`}
          </span>
        </div>

        <div className="divide-y divide-slate-200">
          {charter.cards.map((card) => {
            const Icon =
              CARD_ICON_MAP[card.id as keyof typeof CARD_ICON_MAP] ?? Target;
            const style = TONE_STYLES[card.tone];
            const isOpen = openQuestionId === card.id;

            return (
              <div
                key={card.id}
                className={cn("border-l-4 transition-colors", style.border)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  data-testid={`faq-question-${card.id}`}
                  onClick={() => toggleQuestion(card.id)}
                  className={cn(
                    "w-full text-left px-4 sm:px-6 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer",
                    isOpen ? "bg-[#e5f0ff]/60" : "hover:bg-slate-50",
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "size-8 rounded-lg inline-flex items-center justify-center shrink-0",
                        style.iconBg,
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold leading-none mb-1",
                          style.badgeBg,
                        )}
                      >
                        {card.badge}
                      </span>
                      <h4 className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold text-[#0747a6] leading-snug">
                        {card.title}
                      </h4>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "size-5 text-[#0747a6] shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                {isOpen && (
                  <div
                    data-testid={`faq-answer-${card.id}`}
                    className="px-4 sm:px-6 pb-5 pt-2 bg-[#fffdf6] border-t border-slate-100 space-y-2.5"
                  >
                    {card.subtitle && (
                      <p className="text-xs sm:text-sm font-bold text-[#1a232c] leading-snug">
                        {card.subtitle}
                      </p>
                    )}

                    <ul className="space-y-2">
                      {card.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="size-4 text-[#018141] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {card.highlightNote && (
                      <div className="rounded-lg bg-white border border-amber-200 px-3.5 py-2.5 text-xs font-bold text-[#1a232c] leading-snug shadow-2xs">
                        {card.highlightNote}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
