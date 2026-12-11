"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Download, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  deleteMemberRecord,
  updateMemberStatus,
  useLocale,
  useMembers,
} from "@/lib/malamahanadu-store";
import {
  formatMemberStatus,
  getPortalContent,
  getUiCopy,
  localizeMemberRecord,
  normalizeDistrictForLocale,
  normalizeMandalForLocale,
  normalizeStateForLocale,
} from "@/lib/malamahanadu-i18n";
import type { MemberStatus } from "@/types/malamahanadu";

export default function AdminMembersPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const content = getPortalContent(locale);
  const members = useMembers().map((m) => localizeMemberRecord(m, locale));

  const [stateFilter, setStateFilter] = useState("__ALL__");
  const [districtFilter, setDistrictFilter] = useState("__ALL__");
  const [mandalFilter, setMandalFilter] = useState("__ALL__");

  const activeState =
    stateFilter === "__ALL__"
      ? "__ALL__"
      : normalizeStateForLocale(stateFilter, locale);
  const activeDistrict =
    districtFilter === "__ALL__"
      ? "__ALL__"
      : normalizeDistrictForLocale(districtFilter, locale);
  const activeMandal =
    mandalFilter === "__ALL__"
      ? "__ALL__"
      : normalizeMandalForLocale(districtFilter, mandalFilter, locale);

  const mandalOptions =
    activeDistrict !== "__ALL__"
      ? content.telanganaMandalsByDistrict[activeDistrict] ?? []
      : [];

  const filtered = members.filter((m) => {
    if (activeState !== "__ALL__" && m.state !== activeState) return false;
    if (activeDistrict !== "__ALL__" && m.district !== activeDistrict)
      return false;
    if (activeMandal !== "__ALL__" && m.mandal !== activeMandal)
      return false;
    return true;
  });

  const handleStatus = (id: string, status: MemberStatus) => {
    updateMemberStatus(id, status);
  };

  const handleDelete = (id: string) => {
    deleteMemberRecord(id);
  };

  const handleExportCsv = () => {
    const header = [
      "ID",
      "NAME",
      "DESIGNATION",
      "PHONE",
      "BLOOD GROUP",
      "STATUS",
      "STATE",
      "DISTRICT",
      "MANDAL",
      "DATE",
    ];
    const rows = filtered.map((m) => [
      m.memberId,
      m.fullName,
      m.designation,
      m.phoneNumber,
      m.bloodGroup,
      m.status,
      m.state,
      m.district,
      m.mandal,
      m.createdAt.slice(0, 10),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "malamahanadu-members.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const approvedCount = members.filter((m) => m.status === "approved").length;
  const pendingCount = members.filter((m) => m.status === "pending").length;

  return (
    <AdminShell
      title={t.membersTitle}
      subtitle={t.membersSub}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: t.kpiMembers, value: members.length },
            { label: t.approvedMembers, value: approvedCount },
            { label: t.pendingApps, value: pendingCount },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
            >
              <p className="text-xs font-bold text-slate-500">{kpi.label}</p>
              <p className="text-2xl font-extrabold text-[#0747a6] mt-1">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select
              value={activeState}
              onChange={(e) => setStateFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="__ALL__">{t.allStates}</option>
              {content.adminStates.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={activeDistrict}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setMandalFilter("__ALL__");
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="__ALL__">{t.allDistricts}</option>
              {content.telanganaDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              value={activeMandal}
              onChange={(e) => setMandalFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="__ALL__">{t.allMandals}</option>
              {mandalOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#00a651] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Download className="size-4" />
            {t.exportCsv}
          </button>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0747a6] text-white text-xs">
              <tr>
                <th className="px-4 py-3">{locale === "en" ? "ID" : "ఐడీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Name" : "పేరు"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Contact" : "సంప్రదింపు"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Blood Group" : "బ్లడ్ గ్రూప్"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Status" : "స్థితి"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Location" : "ప్రాంతం"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Date" : "తేదీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Actions" : "చర్యలు"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#0747a6]">
                    <Link href={`/verify/${m.memberId}`} className="hover:underline">
                      {m.memberId}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold">{m.fullName}</p>
                    <p className="text-xs text-slate-500">{m.designation}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <p>{m.phoneNumber}</p>
                    <p className="text-slate-500">{m.emailAddress}</p>
                  </td>
                  <td className="px-4 py-3 font-bold text-[#d71920]">
                    {m.bloodGroup || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold">
                      {formatMemberStatus(m.status, locale)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {m.mandal}, {m.district}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {m.createdAt.slice(0, 10)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStatus(m.id, "approved")}
                        title={locale === "en" ? "Approve" : "ఆమోదించండి"}
                        className="rounded bg-[#00a651] p-1.5 text-white hover:bg-[#018141] cursor-pointer"
                      >
                        <Check className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatus(m.id, "rejected")}
                        title={locale === "en" ? "Reject" : "తిరస్కరించండి"}
                        className="rounded bg-amber-500 p-1.5 text-white hover:bg-amber-600 cursor-pointer"
                      >
                        <X className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(m.id)}
                        title={locale === "en" ? "Delete" : "తొలగించండి"}
                        className="rounded bg-[#d71920] p-1.5 text-white hover:bg-red-700 cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
