"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileEdit,
  FileWarning,
  HeartHandshake,
  Images,
  Users,
} from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  useComplaints,
  useDonations,
  useGalleryItems,
  useLocale,
  useMembers,
} from "@/lib/malamahanadu-store";
import {
  formatComplaintStatus,
  formatMemberStatus,
  getUiCopy,
  localizeComplaintRecord,
  localizeMemberRecord,
} from "@/lib/malamahanadu-i18n";

export default function AdminDashboardPage() {
  const locale = useLocale();
  const ui = getUiCopy(locale);
  const t = ui.admin;
  const categoryLabels = new Map(
    ui.complaints.categories.map((cat) => [cat.value, cat.label]),
  );
  const members = useMembers().map((m) => localizeMemberRecord(m, locale));
  const donations = useDonations();
  const complaints = useComplaints().map((c) => localizeComplaintRecord(c, locale));
  const gallery = useGalleryItems();

  const totalRaised = donations.reduce((acc, d) => acc + d.amount, 0);
  const imageCount = gallery.filter((g) => g.type === "image").length;
  const videoCount = gallery.filter((g) => g.type === "video").length;

  return (
    <AdminShell
      title={t.dashTitle}
      subtitle={t.dashSub}
    >
      <div className="space-y-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#1a1f37] via-[#0747a6] to-[#018141] p-5 sm:p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-[#ffcb05]">
              {locale === "en" ? "FULL WEBSITE CMS ACCESS" : "పూర్తి వెబ్‌సైట్ నిర్వహణ (CMS)"}
            </p>
            <h2 className="text-lg sm:text-xl font-bold">
              {locale === "en"
                ? "Upload Posts, Edit News, Update Schemes, Hero Banners, Leaders & FAQs"
                : "పోస్టులు అప్‌లోడ్, వార్తలు, పథకాలు, బ్యానర్లు, నాయకులు & అన్ని సెక్షన్లను మార్చండి"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/admin/content"
              className="inline-flex items-center gap-2 rounded-lg bg-[#ffcb05] hover:bg-[#f5b800] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#1a232c] transition-colors"
            >
              <FileEdit className="size-4" />
              <span>{t.nav.content}</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/admin/content?tab=google_forms"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
            >
              <span>{locale === "en" ? "Google Forms" : "గూగుల్ ఫారమ్స్"}</span>
            </Link>
            <Link
              href="/admin/content?tab=polling"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
            >
              <span>{locale === "en" ? "Run Poll" : "పోలింగ్"}</span>
            </Link>
            <Link
              href="/admin/content?tab=ads"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
            >
              <span>{locale === "en" ? "Ads" : "యాడ్స్"}</span>
            </Link>
            <Link
              href="/admin/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 text-xs font-bold text-white transition-colors"
            >
              <Images className="size-4" />
              <span>{t.nav.gallery}</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: t.kpiMembers,
              value: members.length,
              sub:
                locale === "en"
                  ? `${members.filter((m) => m.status === "approved").length} Approved • ${members.filter((m) => m.status === "pending").length} Pending`
                  : `${members.filter((m) => m.status === "approved").length} ఆమోదితం • ${members.filter((m) => m.status === "pending").length} పెండింగ్`,
              href: "/admin/members",
              icon: Users,
              accent: "border-t-[#0747a6]",
            },
            {
              title: t.kpiDonations,
              value: `₹${totalRaised.toLocaleString("en-IN")}`,
              sub:
                locale === "en"
                  ? `${donations.length} logged donations`
                  : `${donations.length} నమోదైన విరాళాలు`,
              href: "/admin/donations",
              icon: HeartHandshake,
              accent: "border-t-[#00a651]",
            },
            {
              title: t.kpiComplaints,
              value: complaints.length,
              sub:
                locale === "en"
                  ? `${complaints.filter((c) => c.status === "pending").length} under review`
                  : `${complaints.filter((c) => c.status === "pending").length} సమీక్షలో ఉన్నాయి`,
              href: "/admin/complaints",
              icon: FileWarning,
              accent: "border-t-[#ed1c24]",
            },
            {
              title: t.kpiGallery,
              value: gallery.length,
              sub:
                locale === "en"
                  ? `${imageCount} images • ${videoCount} videos`
                  : `${imageCount} చిత్రాలు • ${videoCount} వీడియోలు`,
              href: "/admin/gallery",
              icon: Images,
              accent: "border-t-[#ffcb05]",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Link
                key={kpi.title}
                href={kpi.href}
                className={`rounded-xl bg-white border border-slate-200 border-t-4 ${kpi.accent} p-5 shadow-sm hover:shadow-md transition-shadow block`}
              >
                <div className="flex items-center justify-between text-slate-500 mb-2">
                  <span className="text-xs font-bold tracking-wider">
                    {kpi.title}
                  </span>
                  <Icon className="size-5 text-[#0747a6]" />
                </div>
                <p className="text-2xl font-extrabold text-[#1a232c]">
                  {kpi.value}
                </p>
                <p className="text-xs text-slate-500 mt-1">{kpi.sub}</p>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0747a6]">
                {t.recentApps}
              </h2>
              <Link
                href="/admin/members"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0747a6] hover:underline"
              >
                {t.manageAll} <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {members.length === 0 ? (
                <p className="py-6 text-center text-xs font-medium text-slate-500">
                  {locale === "en"
                    ? "No membership applications recorded yet."
                    : "ఇంకా సభ్యత్వ దరఖాస్తులు నమోదు కాలేదు."}
                </p>
              ) : (
                members.slice(0, 5).map((m) => (
                  <div
                    key={m.id}
                    className="py-2.5 flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#1a232c]">{m.fullName}</p>
                      <p className="text-xs text-slate-500">
                        {m.memberId} • {m.district}
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#0747a6]">
                      {formatMemberStatus(m.status, locale)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0747a6]">
                {t.recentComplaints}
              </h2>
              <Link
                href="/admin/complaints"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0747a6] hover:underline"
              >
                {t.goDetails} <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {complaints.length === 0 ? (
                <p className="py-6 text-center text-xs font-medium text-slate-500">
                  {locale === "en"
                    ? "No complaints recorded yet."
                    : "ఇంకా ఫిర్యాదులు నమోదు కాలేదు."}
                </p>
              ) : (
                complaints.slice(0, 3).map((c) => (
                  <div
                    key={c.id}
                    className="py-2.5 flex items-center justify-between text-sm"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="font-bold text-[#1a232c] truncate">
                        {c.subject}
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.referenceId} •{" "}
                        {categoryLabels.get(c.complaintType) ?? c.complaintType}
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 shrink-0">
                      {formatComplaintStatus(c.status, locale)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
