"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/sites/malamahanadu/AdminShell";
import {
  deleteDonationRecord,
  updateDonationStatus,
  useDonations,
  useLocale,
} from "@/lib/malamahanadu-store";
import {
  formatDonationStatus,
  getUiCopy,
  localizeDonationRecord,
} from "@/lib/malamahanadu-i18n";
import type { DonationStatus } from "@/types/malamahanadu";

export default function AdminDonationsPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const donations = useDonations().map((d) => localizeDonationRecord(d, locale));
  const [statusFilter, setStatusFilter] = useState<string>("__ALL__");

  const filtered =
    statusFilter === "__ALL__"
      ? donations
      : donations.filter((d) => d.status === statusFilter);

  const totalRaised = donations.reduce((sum, d) => sum + d.amount, 0);

  const handleStatus = (id: string, status: DonationStatus) => {
    updateDonationStatus(id, status);
  };

  return (
    <AdminShell
      title={t.donationsTitle}
      subtitle={t.donationsSub}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: t.kpiDonations, value: donations.length },
            {
              label: formatDonationStatus("pending", locale),
              value: donations.filter((d) => d.status === "pending").length,
            },
            {
              label: formatDonationStatus("verified", locale),
              value: donations.filter((d) => d.status === "verified").length,
            },
            {
              label: formatDonationStatus("acknowledged", locale),
              value: donations.filter((d) => d.status === "acknowledged").length,
            },
            {
              label: locale === "en" ? "Total Funds" : "మొత్తం నిధి",
              value: `₹${totalRaised.toLocaleString("en-IN")}`,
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

        <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="__ALL__">{t.allStatuses}</option>
            <option value="pending">{formatDonationStatus("pending", locale)}</option>
            <option value="verified">{formatDonationStatus("verified", locale)}</option>
            <option value="acknowledged">{formatDonationStatus("acknowledged", locale)}</option>
          </select>
          <span className="text-xs text-slate-500">
            {locale === "en"
              ? `Total ${filtered.length} donations`
              : `మొత్తం ${filtered.length} విరాళాలు`}
          </span>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#0747a6] text-white text-xs">
              <tr>
                <th className="px-4 py-3">{locale === "en" ? "Donor Details" : "దాత వివరాలు"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Amount" : "మొత్తం"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Payment Method" : "చెల్లింపు విధానం"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Reference ID" : "రిఫరెన్స్ ఐడీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Date" : "తేదీ"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Status" : "స్థితి"}</th>
                <th className="px-4 py-3">{locale === "en" ? "Actions" : "చర్యలు"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-bold">{d.fullName}</p>
                    <p className="text-xs text-slate-500">
                      {d.phoneNumber} {d.emailAddress ? `• ${d.emailAddress}` : ""}
                    </p>
                  </td>
                  <td className="px-4 py-3 font-extrabold text-[#018141]">
                    ₹{d.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold">
                    {d.paymentMethod.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 max-w-xs truncate">
                    {d.notes || d.referenceId}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {d.createdAt.slice(0, 10)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold">
                      {formatDonationStatus(d.status, locale)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStatus(d.id, "verified")}
                        title={locale === "en" ? "Verify" : "ధృవీకరించండి"}
                        className="rounded bg-[#0747a6] p-1.5 text-white cursor-pointer"
                      >
                        <Check className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatus(d.id, "acknowledged")}
                        title={locale === "en" ? "Acknowledge" : "రసీదు జారీ చేయండి"}
                        className="rounded bg-[#00a651] p-1.5 text-white cursor-pointer"
                      >
                        <CheckCircle2 className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDonationRecord(d.id)}
                        title={locale === "en" ? "Delete" : "తొలగించండి"}
                        className="rounded bg-[#d71920] p-1.5 text-white cursor-pointer"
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
