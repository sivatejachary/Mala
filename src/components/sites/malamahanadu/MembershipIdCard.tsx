"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Printer, RotateCw } from "lucide-react";
import type { MemberRecord } from "@/types/malamahanadu";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { useLocale } from "@/lib/malamahanadu-store";
import {
  getPortalContent,
  getUiCopy,
  normalizeDesignationForLocale,
  normalizeDistrictForLocale,
  normalizeMandalForLocale,
  normalizeStateForLocale,
} from "@/lib/malamahanadu-i18n";
import { transliterateToTelugu } from "@/lib/telugu-transliterate";
import { cn } from "@/lib/utils";

interface MembershipIdCardProps {
  member: MemberRecord;
  showControls?: boolean;
}

export function MembershipIdCard({
  member,
  showControls = true,
}: MembershipIdCardProps) {
  const locale = useLocale();
  const t = getUiCopy(locale).idCard;
  const content = getPortalContent(locale);
  const [side, setSide] = useState<"front" | "back">("front");
  const [qrSvg, setQrSvg] = useState<string>("");

  const localizedDesignation = member.designation
    ? normalizeDesignationForLocale(member.designation, locale)
    : t.defaultDesignation;
  const localizedState = member.state
    ? normalizeStateForLocale(member.state, locale)
    : t.defaultState;
  const localizedDistrict = member.district
    ? normalizeDistrictForLocale(member.district, locale)
    : "";
  const localizedMandal =
    member.district && member.mandal
      ? normalizeMandalForLocale(member.district, member.mandal, locale)
      : member.mandal;
  const displayName =
    locale === "te" ? transliterateToTelugu(member.fullName) : member.fullName;
  const displayFather =
    locale === "te"
      ? transliterateToTelugu(member.fatherHusbandName)
      : member.fatherHusbandName;
  const displayVillage =
    locale === "te" ? transliterateToTelugu(member.village) : member.village;
  const displayFullAddress =
    locale === "te"
      ? transliterateToTelugu(member.fullAddress)
      : member.fullAddress;
  const displayMemberId =
    member.memberId === "MM-TS-STATE-PREVIEW" ||
    member.memberId === "MM-AP-STATE-PREVIEW"
      ? locale === "en"
        ? member.memberId
        : t.previewIdValue
      : member.memberId;

  useEffect(() => {
    const verifyUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/verify/${member.memberId}`
        : `https://malamahanadu.org/verify/${member.memberId}`;

    QRCode.toString(verifyUrl, {
      type: "svg",
      margin: 1,
      width: 112,
      color: { dark: "#123a6f", light: "#ffffff" },
    })
      .then((svg) => setQrSvg(svg))
      .catch(() => setQrSvg(""));
  }, [member.memberId]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {showControls && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSide("front")}
              className={cn(
                "px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer",
                side === "front"
                  ? "bg-[#0b4fa2] text-white shadow-xs"
                  : "text-slate-700 hover:text-[#0b4fa2]",
              )}
            >
              {t.frontTab}
            </button>
            <button
              type="button"
              onClick={() => setSide("back")}
              className={cn(
                "px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer",
                side === "back"
                  ? "bg-[#0b4fa2] text-white shadow-xs"
                  : "text-slate-700 hover:text-[#0b4fa2]",
              )}
            >
              {t.backTab}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSide((s) => (s === "front" ? "back" : "front"))}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCw className="size-3.5" />
              {t.flipBtn}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0b4fa2] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0747a6] cursor-pointer"
            >
              <Printer className="size-3.5" />
              {t.printBtn}
            </button>
          </div>
        </div>
      )}

      <div className="print-only-card w-full max-w-[600px] mx-auto">
        {side === "front" ? (
          <div className="relative overflow-hidden rounded-xl border-2 border-[#0b4fa2] bg-white shadow-xl min-h-[295px] flex flex-col justify-between select-none">
            <img
              src={SITE_ASSETS.ashokaChakra}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 opacity-10"
            />

            <div className="relative bg-[#0b4fa2] text-white px-3.5 sm:px-5 pt-2.5 pb-4 flex items-center justify-between gap-2">
              <div className="size-11 sm:size-14 rounded-full bg-white border-2 border-[#ffcb05] overflow-hidden shrink-0 shadow-xs">
                <img
                  src={SITE_ASSETS.ambedkar}
                  alt={locale === "en" ? "Dr. B.R. Ambedkar" : "డా. బి.ఆర్. అంబేద్కర్"}
                  className="size-full object-cover object-top"
                />
              </div>
              <div className="flex-1 text-center px-1">
                <h4 className="text-base sm:text-xl font-extrabold tracking-wide leading-tight">
                  {t.title}
                </h4>
                <p className="text-[10px] sm:text-xs font-extrabold text-[#ffd700] tracking-wide">
                  {t.regNoBadge}
                </p>
                <p className="text-[9px] sm:text-[11px] font-semibold text-blue-100">
                  {t.subtitle}
                </p>
              </div>
              <div className="size-11 sm:size-14 rounded-full bg-white border-2 border-[#ffcb05] overflow-hidden shrink-0 shadow-xs">
                <img
                  src={SITE_ASSETS.pvRao}
                  alt={locale === "en" ? "P.V. Rao" : "పి.వి. రావు"}
                  className="size-full object-cover object-top"
                />
              </div>
              <svg
                viewBox="0 0 856 32"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 w-full h-3 sm:h-4"
              >
                <path
                  d="M0,18 C210,36 620,0 856,16 L856,32 L0,32 Z"
                  fill="#F28C28"
                />
              </svg>
            </div>

            <div className="relative z-10 flex-1 px-3 sm:px-6 py-2.5 flex items-center gap-2.5 sm:gap-4">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-[68px] h-[84px] sm:w-28 sm:h-32 rounded-md border-2 border-[#0b4fa2] bg-slate-100 overflow-hidden shadow-xs">
                  <img
                    src={member.photoDataUrl || SITE_ASSETS.chennaiah}
                    alt={member.fullName}
                    className="size-full object-cover"
                  />
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold text-[#018141]">
                  {t.validThru}
                </span>
              </div>

              <div className="flex-1 min-w-0 space-y-1 sm:space-y-1.5 text-[10px] sm:text-xs">
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-1 items-start">
                  <span className="font-bold text-[#123a6f]">{t.nameLabel}</span>
                  <span className="font-bold text-slate-900 break-words leading-snug">
                    {displayName}
                  </span>
                </div>
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-1 items-start">
                  <span className="font-bold text-[#123a6f]">{t.designationLabel}</span>
                  <span className="font-bold text-[#0b4fa2] break-words leading-snug">
                    {localizedDesignation}
                  </span>
                </div>
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-1 items-start">
                  <span className="font-bold text-[#123a6f]">{t.stateLabel}</span>
                  <span className="font-semibold text-slate-800 break-words leading-snug">
                    {localizedState}
                    {localizedDistrict ? ` (${localizedDistrict})` : ""}
                  </span>
                </div>
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-1 items-start">
                  <span className="font-bold text-[#123a6f]">{t.idNoLabel}</span>
                  <span className="font-extrabold text-[#0b4fa2] tracking-tight break-all leading-snug">
                    {displayMemberId}
                  </span>
                </div>
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-1 items-start">
                  <span className="font-bold text-[#123a6f]">{t.mobileLabel}</span>
                  <span className="font-semibold text-slate-800 break-words leading-snug">
                    {member.phoneNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 px-4 sm:px-6 pb-2.5 flex items-end justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={SITE_ASSETS.logo}
                  alt={locale === "en" ? "Mala Mahanadu Emblem" : "మాల మహానాడు ముద్ర"}
                  className="size-9 sm:size-11 object-contain"
                />
                <span className="text-[9px] sm:text-[10px] font-semibold text-slate-600">
                  {t.regLine}
                </span>
              </div>

              <div className="text-center">
                <img
                  src={SITE_ASSETS.signature}
                  alt={t.signLabel}
                  className="h-6 sm:h-8 mx-auto object-contain mix-blend-multiply"
                />
                <p className="text-[9px] sm:text-[11px] font-bold text-[#123a6f] border-t border-slate-400 pt-0.5 px-2">
                  {t.signLabel}
                </p>
              </div>
            </div>

            <div
              className="h-2.5 w-full"
              style={{ background: "linear-gradient(to right, #4caf50, #66bb6a)" }}
            />
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl border-2 border-[#0b4fa2] bg-white shadow-xl min-h-[295px] flex flex-col justify-between select-none">
            <img
              src={SITE_ASSETS.ashokaChakra}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 opacity-10"
            />

            <div className="bg-[#0b4fa2] text-white px-4 py-2 flex items-center justify-between gap-2">
              <span className="text-xs sm:text-base font-bold tracking-wide">
                {t.backHeader}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-[#ffd700] text-right">
                {t.regNoBadge} • {displayMemberId}
              </span>
            </div>

            <div className="relative z-10 flex-1 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0 space-y-1.5 text-[11px] sm:text-sm">
                <div>
                  <span className="font-bold text-[#123a6f]">
                    {t.fatherLabel}{" "}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {displayFather}
                  </span>
                </div>
                <div>
                  <span className="font-bold text-[#123a6f]">{t.addressLabel}{" "}</span>
                  <span className="text-slate-800">
                    {displayFullAddress ||
                      `${displayVillage ? `${displayVillage}, ` : ""}${localizedMandal}, ${localizedDistrict}, ${localizedState}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  <div>
                    <span className="font-bold text-[#123a6f]">
                      {t.bloodLabel}{" "}
                    </span>
                    <span className="font-bold text-[#d71920]">
                      {member.bloodGroup || "O+"}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#123a6f]">
                      {t.emergencyLabel}{" "}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {content.contact.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-1 text-[9.5px] sm:text-[11px] text-slate-700 leading-snug">
                  <p>
                    <span className="font-bold text-[#123a6f]">{t.objectiveHeading} </span>
                    <span>{content.organizationObjective.text}</span>
                  </p>
                  <p className="font-semibold text-[#0b4fa2]">
                    {t.disclaimer}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-center gap-1 rounded-lg border border-[#0b4fa2]/30 bg-white p-2 shadow-xs">
                {qrSvg ? (
                  <div
                    className="size-20 sm:size-28 [&>svg]:size-full"
                    dangerouslySetInnerHTML={{ __html: qrSvg }}
                  />
                ) : (
                  <div className="size-20 sm:size-28 bg-slate-100 animate-pulse rounded" />
                )}
                <span className="text-[9px] font-bold text-[#123a6f]">
                  {t.scanVerify}
                </span>
              </div>
            </div>

            <div
              className="h-2.5 w-full"
              style={{ background: "linear-gradient(to right, #4caf50, #66bb6a)" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
