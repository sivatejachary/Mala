"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { useLocale } from "@/lib/malamahanadu-store";
import { getUiCopy } from "@/lib/malamahanadu-i18n";

export default function VerifyIndexPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = getUiCopy(locale).verify;
  const [memberId, setMemberId] = useState("MM-TS-STATE-0001");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberId.trim()) return;
    router.push(`/verify/${encodeURIComponent(memberId.trim())}`);
  };

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-xl px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-full bg-[#0747a6] text-[#ffcb05] inline-flex items-center justify-center">
              <ShieldCheck className="size-6" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
                {t.lookupTitle}
              </h2>
              <p className="text-xs text-slate-500">
                {t.lookupHint}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <Search className="size-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm font-mono focus:border-[#0747a6] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#0747a6] hover:bg-[#018141] py-2.5 text-sm font-bold text-white transition-colors cursor-pointer"
            >
              {t.submitBtn}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
            <p className="font-semibold text-slate-700">{t.samplesHeading}</p>
            <div className="flex flex-wrap gap-2">
              {[
                "MM-TS-STATE-0001",
                "MM-TS-STATE-0002",
                "MM-TS-STATE-0003",
              ].map((sample) => (
                <Link
                  key={sample}
                  href={`/verify/${sample}`}
                  className="rounded-md bg-[#e5f0ff] px-2.5 py-1 font-mono font-bold text-[#0747a6] hover:bg-[#ffcb05] hover:text-[#1a232c]"
                >
                  {sample}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
