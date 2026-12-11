"use client";

import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  deleteComplaintRecord,
  updateComplaintStatus,
  useComplaints,
  useLocale,
} from "@/lib/malamahanadu-store";
import {
  formatComplaintStatus,
  getUiCopy,
  localizeComplaintRecord,
} from "@/lib/malamahanadu-i18n";
import type { ComplaintStatus } from "@/types/malamahanadu";

export default function AdminComplaintsPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const cCopy = getUiCopy(locale).complaints;
  const complaints = useComplaints().map((c) => localizeComplaintRecord(c, locale));
  const [statusFilter, setStatusFilter] = useState("__ALL__");
  const [typeFilter, setTypeFilter] = useState("__ALL__");

  const filtered = complaints.filter((c) => {
    if (statusFilter !== "__ALL__" && c.status !== statusFilter) return false;
    if (typeFilter !== "__ALL__" && c.complaintType !== typeFilter) return false;
    return true;
  });

  return (
    <AdminShell
      title={t.complaintsTitle}
      subtitle={t.complaintsSub}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: t.kpiComplaints, value: complaints.length },
            {
              label: formatComplaintStatus("pending", locale),
              value: complaints.filter((c) => c.status === "pending").length,
            },
            {
              label: formatComplaintStatus("in_progress", locale),
              value: complaints.filter((c) => c.status === "in_progress").length,
            },
            {
              label: formatComplaintStatus("resolved", locale),
              value: complaints.filter((c) => c.status === "resolved").length,
            },
            {
              label: formatComplaintStatus("closed", locale),
              value: complaints.filter((c) => c.status === "closed").length,
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-slate-200 p-4 shadow-sm"
            >
              <p className="text-[11px] font-bold text-slate-500">
                {kpi.label}
              </p>
              <p className="text-xl font-extrabold text-[#0747a6] mt-1">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="__ALL__">{t.allStatuses}</option>
            <option value="pending">{formatComplaintStatus("pending", locale)}</option>
            <option value="in_progress">{formatComplaintStatus("in_progress", locale)}</option>
            <option value="resolved">{formatComplaintStatus("resolved", locale)}</option>
            <option value="closed">{formatComplaintStatus("closed", locale)}</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="__ALL__">{t.allCategories}</option>
            {cCopy.categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0747a6] text-white text-xs">
              <tr>
                <th className="px-4 py-3">{locale === "en" ? "Complainant" : "ఫిర్యాదుదారు"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Category" : "రకం"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Subject" : "విషయం"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Reference ID" : "రిఫరెన్స్ ఐడీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Date" : "తేదీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Status" : "స్థితి"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Actions" : "చర్యలు"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((c) => {
                const localizedCategory =
                  cCopy.categories.find((cat) => cat.value === c.complaintType)?.label ??
                  c.complaintType;
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-bold">{c.fullName}</p>
                      <p className="text-xs text-slate-500">
                        {c.phoneNumber} •{" "}
                        {c.address || (locale === "en" ? "No address provided" : "చిరునామా లేదు")}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold">
                      {localizedCategory}
                    </td>
                    <td className="px-4 py-3 max-w-xs">
                      <p className="font-semibold text-[#1a232c]">{c.subject}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {c.detailedDescription}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-[#0747a6]">
                      {c.referenceId}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {c.createdAt.slice(0, 10)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={c.status}
                        onChange={(e) =>
                          updateComplaintStatus(
                            c.id,
                            e.target.value as ComplaintStatus,
                          )
                        }
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold"
                      >
                        <option value="pending">{formatComplaintStatus("pending", locale)}</option>
                        <option value="in_progress">{formatComplaintStatus("in_progress", locale)}</option>
                        <option value="resolved">{formatComplaintStatus("resolved", locale)}</option>
                        <option value="closed">{formatComplaintStatus("closed", locale)}</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => deleteComplaintRecord(c.id)}
                        title={locale === "en" ? "Delete" : "తొలగించండి"}
                        className="rounded bg-[#d71920] p-1.5 text-white cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
