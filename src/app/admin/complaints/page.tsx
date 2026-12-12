"use client";

import React, { useEffect, useState } from "react";
import { Download, Edit3, Paperclip, Trash2, X } from "lucide-react";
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
import type { ComplaintRecord, ComplaintStatus } from "@/types/malamahanadu";

export default function AdminComplaintsPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).admin;
  const cCopy = getUiCopy(locale).complaints;
  const complaints = useComplaints().map((c) => localizeComplaintRecord(c, locale));
  const [statusFilter, setStatusFilter] = useState("__ALL__");
  const [typeFilter, setTypeFilter] = useState("__ALL__");
  const [editing, setEditing] = useState<ComplaintRecord | null>(null);
  const [editStatus, setEditStatus] = useState<ComplaintStatus>("pending");
  const [editUnit, setEditUnit] = useState("");
  const [editNote, setEditNote] = useState("");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    if (!editing) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editing]);

  const openEditor = (c: ComplaintRecord) => {
    setActionError("");
    setEditing(c);
    setEditStatus(c.status);
    setEditUnit(c.assignedUnit ?? "");
    setEditNote(c.actionNote ?? "");
  };

  const handleSaveCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setActionError("");
    try {
      await updateComplaintStatus(editing.id, editStatus, editUnit.trim(), editNote.trim());
      setEditing(null);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not update complaint record."
            : "ఫిర్యాదు స్థితిని నవీకరించలేకపోయాము.",
      );
    }
  };

  const handleStatusChange = async (id: string, status: ComplaintStatus) => {
    setActionError("");
    try {
      await updateComplaintStatus(id, status);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not update complaint status."
            : "ఫిర్యాదు స్థితిని నవీకరించలేకపోయాము.",
      );
    }
  };

  const handleDelete = async (id: string, referenceId: string) => {
    const confirmed = window.confirm(
      locale === "en"
        ? `Delete complaint "${referenceId}"? This cannot be undone.`
        : `ఫిర్యాదు "${referenceId}" ను శాశ్వతంగా తొలగించాలా?`,
    );
    if (!confirmed) return;
    setActionError("");
    try {
      await deleteComplaintRecord(id);
      if (editing?.id === id) setEditing(null);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Could not delete complaint record."
            : "ఫిర్యాదు రికార్డును తొలగించలేకపోయాము.",
      );
    }
  };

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

        {actionError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-[#d71920]">
            {actionError}
          </div>
        )}

        <div className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm font-medium text-slate-500">
              {locale === "en"
                ? "No complaint records match these filters."
                : "ఈ ఫిల్టర్లకు సరిపోయే ఫిర్యాదులు లేవు."}
            </div>
          ) : (
            <>
          <div className="divide-y divide-slate-200 md:hidden">
            {filtered.map((c) => {
              const localizedCategory =
                cCopy.categories.find((cat) => cat.value === c.complaintType)?.label ??
                c.complaintType;
              const safeAttachmentHref =
                c.attachmentDataUrl && c.attachmentDataUrl.startsWith("data:")
                  ? c.attachmentDataUrl
                  : "";
              return (
                <div key={c.id} className="p-4 space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-[#0747a6] break-all">
                        {c.referenceId}
                      </span>
                      <p className="text-sm font-bold text-[#1a232c] mt-0.5">{c.subject}</p>
                      <p className="text-slate-500 line-clamp-2">{c.detailedDescription}</p>
                    </div>
                    <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      {localizedCategory}
                    </span>
                  </div>
                  <p className="text-slate-600">
                    <span className="font-bold text-slate-800">{c.fullName}</span> • {c.phoneNumber} •{" "}
                    {c.createdAt.slice(0, 10)}
                  </p>
                  {c.attachmentName && (
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0747a6]">
                      <Paperclip className="size-3.5 shrink-0" />
                      {safeAttachmentHref ? (
                        <a
                          href={safeAttachmentHref}
                          download={c.attachmentName}
                          className="underline hover:text-[#018141] truncate"
                        >
                          {c.attachmentName}
                        </a>
                      ) : (
                        <span className="truncate">{c.attachmentName}</span>
                      )}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <select
                      value={c.status}
                      onChange={(e) =>
                        void handleStatusChange(
                          c.id,
                          e.target.value as ComplaintStatus,
                        )
                      }
                      className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                    >
                      <option value="pending">{formatComplaintStatus("pending", locale)}</option>
                      <option value="in_progress">{formatComplaintStatus("in_progress", locale)}</option>
                      <option value="resolved">{formatComplaintStatus("resolved", locale)}</option>
                      <option value="closed">{formatComplaintStatus("closed", locale)}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => openEditor(c)}
                      title={locale === "en" ? "Assign Desk & Update Note" : "విభాగం & చర్య నమోదు"}
                      className="rounded bg-[#0747a6] p-2 text-white cursor-pointer"
                    >
                      <Edit3 className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(c.id, c.referenceId)}
                      title={locale === "en" ? "Delete" : "తొలగించండి"}
                      className="rounded bg-[#d71920] p-2 text-white cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs lg:text-sm">
              <thead className="bg-[#0747a6] text-white text-xs">
                <tr>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Complainant" : "ఫిర్యాదుదారు"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Category" : "రకం"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Subject" : "విషయం"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Reference ID" : "రిఫరెన్స్ ఐడీ"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Date" : "తేదీ"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Status" : "స్థితి"}</th>
                  <th className="px-2.5 lg:px-4 py-3">{locale === "en" ? "Actions" : "చర్యలు"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((c) => {
                  const localizedCategory =
                    cCopy.categories.find((cat) => cat.value === c.complaintType)?.label ??
                    c.complaintType;
                  const safeAttachmentHref =
                    c.attachmentDataUrl && c.attachmentDataUrl.startsWith("data:")
                      ? c.attachmentDataUrl
                      : "";
                  return (
                    <tr key={c.id} className="hover:bg-slate-50">
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3">
                        <p className="font-bold leading-snug">{c.fullName}</p>
                        <p className="text-[11px] lg:text-xs text-slate-500">
                          {c.phoneNumber} •{" "}
                          {c.address || (locale === "en" ? "No address provided" : "చిరునామా లేదు")}
                        </p>
                      </td>
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3 text-[11px] lg:text-xs font-semibold">
                        {localizedCategory}
                      </td>
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3 max-w-[160px] lg:max-w-xs">
                        <p className="font-semibold text-[#1a232c] leading-snug">{c.subject}</p>
                        <p className="text-[11px] lg:text-xs text-slate-500 line-clamp-1">
                          {c.detailedDescription}
                        </p>
                        {c.attachmentName && (
                          <div className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0747a6]">
                            <Paperclip className="size-3 shrink-0" />
                            {safeAttachmentHref ? (
                              <a
                                href={safeAttachmentHref}
                                download={c.attachmentName}
                                className="underline hover:text-[#018141]"
                              >
                                {c.attachmentName}
                              </a>
                            ) : (
                              <span>{c.attachmentName}</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3 font-mono text-[11px] lg:text-xs font-bold text-[#0747a6] break-all">
                        {c.referenceId}
                      </td>
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3 text-[11px] lg:text-xs text-slate-500 whitespace-nowrap">
                        {c.createdAt.slice(0, 10)}
                      </td>
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3">
                        <select
                          value={c.status}
                          onChange={(e) =>
                            void handleStatusChange(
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
                      <td className="px-2.5 lg:px-4 py-2.5 lg:py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditor(c)}
                            title={locale === "en" ? "Assign Desk & Update Note" : "విభాగం & చర్య నమోదు"}
                            className="rounded bg-[#0747a6] p-1.5 text-white cursor-pointer"
                          >
                            <Edit3 className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(c.id, c.referenceId)}
                            title={locale === "en" ? "Delete" : "తొలగించండి"}
                            className="rounded bg-[#d71920] p-1.5 text-white cursor-pointer"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
            </>
          )}
        </div>
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditing(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0747a6] text-white">
              <h3 className="text-sm sm:text-base font-bold">
                {locale === "en"
                  ? `Update Tracking Action — ${editing.referenceId}`
                  : `దరఖాస్తు చర్య నవీకరణ — ${editing.referenceId}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full p-1 hover:bg-white/20 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCase} className="p-5 space-y-4">
              {editing.attachmentName && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0 font-semibold text-slate-700">
                    <Paperclip className="size-4 text-[#0747a6] shrink-0" />
                    <span className="truncate">{editing.attachmentName}</span>
                  </div>
                  {editing.attachmentDataUrl && editing.attachmentDataUrl.startsWith("data:") && (
                    <a
                      href={editing.attachmentDataUrl}
                      download={editing.attachmentName}
                      className="inline-flex items-center gap-1 rounded bg-[#0747a6] px-2.5 py-1 text-[11px] font-bold text-white shrink-0"
                    >
                      <Download className="size-3" />
                      <span>{locale === "en" ? "Download" : "డౌన్‌లోడ్"}</span>
                    </a>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {locale === "en" ? "Application Status" : "దరఖాస్తు స్థితి"}
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as ComplaintStatus)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                >
                  <option value="pending">{formatComplaintStatus("pending", locale)}</option>
                  <option value="in_progress">{formatComplaintStatus("in_progress", locale)}</option>
                  <option value="resolved">{formatComplaintStatus("resolved", locale)}</option>
                  <option value="closed">{formatComplaintStatus("closed", locale)}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {locale === "en"
                    ? "Assigned Reviewing Desk / Unit"
                    : "పరిశీలిస్తున్న విభాగం / అధికారి బృందం"}
                </label>
                <input
                  type="text"
                  value={editUnit}
                  onChange={(e) => setEditUnit(e.target.value)}
                  placeholder={
                    locale === "en"
                      ? "e.g. Education Cell & Hyderabad Legal Committee"
                      : "ఉదా: ఎడ్యుకేషన్ సెల్ & హైదరాబాద్ కమిటీ"
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {locale === "en"
                    ? "Public Safe Action Note (No PII / Medical Details)"
                    : "సభ్యులకు కనిపించే చర్య గమనిక (వ్యక్తిగత వివరాలు లేకుండా)"}
                </label>
                <textarea
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder={
                    locale === "en"
                      ? "e.g. Forwarded to district SC scholarship officer with verification letter."
                      : "ఉదా: జిల్లా SC సంక్షేమ అధికారికి సిఫార్సు పత్రం పంపబడింది."
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {locale === "en" ? "Cancel" : "రద్దు"}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#0747a6] hover:bg-[#018141] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {locale === "en" ? "Save Update" : "సేవ్ చేయండి"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
