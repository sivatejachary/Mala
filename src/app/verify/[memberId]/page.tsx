"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { MembershipIdCard } from "@/components/sites/malamahanadu/MembershipIdCard";
import {
  fetchMemberByVerifyId,
  useHydrated,
  useLocale,
} from "@/lib/malamahanadu-store";
import {
  formatMemberStatus,
  getUiCopy,
  localizeMemberRecord,
} from "@/lib/malamahanadu-i18n";
import type { MemberRecord } from "@/types/malamahanadu";

export default function VerifyMemberResultPage({
  params,
}: {
  params: Promise<{ memberId: string }>;
}) {
  const { memberId } = use(params);
  let decodedId = memberId;
  try {
    decodedId = decodeURIComponent(memberId);
  } catch {
    decodedId = memberId;
  }

  const locale = useLocale();
  const t = getUiCopy(locale).verify;
  const hydrated = useHydrated();
  const [lookup, setLookup] = useState<{
    resolvedId: string;
    member: MemberRecord | null;
  }>({ resolvedId: "", member: null });

  useEffect(() => {
    let active = true;
    void fetchMemberByVerifyId(decodedId).then((found) => {
      if (active) {
        setLookup({ resolvedId: decodedId, member: found });
      }
    });
    return () => {
      active = false;
    };
  }, [decodedId]);

  const loading = !hydrated || lookup.resolvedId !== decodedId;
  const rawMember = lookup.resolvedId === decodedId ? lookup.member : null;
  const member = rawMember ? localizeMemberRecord(rawMember, locale) : undefined;

  const isVerified = Boolean(member && member.status === "approved");

  return (
    <SiteShell>
      <div className="no-print">
        <PageBanner
          title={t.resultBannerTitle}
          subtitle={`${t.resultBannerSub} ${decodedId}`}
          breadcrumb={t.breadcrumb}
        />
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 space-y-6">
        <Link
          href="/verify"
          className="no-print inline-flex items-center gap-1.5 text-sm font-bold text-[#0747a6] hover:underline"
        >
          <ArrowLeft className="size-4" />
          {t.backLink}
        </Link>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            {t.loading}
          </div>
        ) : isVerified && member ? (
          <div className="space-y-6">
            <div className="no-print rounded-2xl border-2 border-[#00a651] bg-emerald-50/70 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="size-9 text-[#00a651]" />
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#018141]">
                    {t.verifiedHeading}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {t.verifiedSub}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-white rounded-xl p-4 border border-emerald-200">
                <div>
                  <span className="text-xs font-bold text-slate-500 block">
                    {t.idLabel}
                  </span>
                  <span className="font-mono font-bold text-[#0747a6]">
                    {member.memberId}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 block">
                    {t.nameLabel}
                  </span>
                  <span className="font-bold text-[#1a232c]">
                    {member.fullName}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 block">
                    {t.phoneLabel}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {member.phoneNumber}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-500 block">
                    {t.statusLabel}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#00a651] px-2.5 py-1 text-xs font-bold leading-none text-white">
                    {t.activeStatus}
                  </span>
                </div>
              </div>
            </div>

            <MembershipIdCard member={member} />
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-red-200 bg-red-50/60 p-8 text-center space-y-3">
            <AlertTriangle className="size-12 text-[#d71920] mx-auto" />
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#d71920]">
              {t.notFoundHeading}
            </h2>
            <p className="text-sm text-slate-700">
              {member
                ? member.status === "pending"
                  ? locale === "en"
                    ? `ID ${member.memberId} is currently '${formatMemberStatus(member.status, locale)}' — ${t.pendingNote}`
                    : `ఐడీ ${member.memberId} ప్రస్తుతం '${formatMemberStatus(member.status, locale)}' స్థితిలో ఉంది — ${t.pendingNote}`
                  : locale === "en"
                    ? `ID ${member.memberId} is marked as '${formatMemberStatus(member.status, locale)}' and is not active for verification.`
                    : `ఐడీ ${member.memberId} ప్రస్తుతం '${formatMemberStatus(member.status, locale)}' స్థితిలో ఉన్నందున ధృవీకరణకు చెల్లుబాటు కాదు.`
                : t.notFoundEmpty}
            </p>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
