"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileUp, Lock, Search, ShieldAlert, X } from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import {
  addComplaintRecord,
  useLocale,
} from "@/lib/malamahanadu-store";
import {
  getPortalContent,
  getUiCopy,
} from "@/lib/malamahanadu-i18n";
import type { ComplaintRecord } from "@/types/malamahanadu";

type ComplaintCategory = ComplaintRecord["complaintType"];

export default function ComplaintsPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).complaints;
  const content = getPortalContent(locale);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [complaintType, setComplaintType] =
    useState<ComplaintCategory>("Education");
  const [subject, setSubject] = useState("");
  const [detailedDescription, setDetailedDescription] = useState("");
  const [attachmentName, setAttachmentName] = useState<string>("");
  const [errorKey, setErrorKey] = useState<"" | "name" | "phone" | "subject" | "desc">("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ComplaintRecord | null>(
    null,
  );

  const error =
    serverError ||
    (errorKey === "name"
      ? t.errName
      : errorKey === "phone"
        ? t.errPhone
        : errorKey === "subject"
          ? t.errSubject
          : errorKey === "desc"
            ? t.errDesc
            : "");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setAttachmentName(file ? file.name : "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!fullName.trim()) {
      setErrorKey("name");
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setErrorKey("phone");
      return;
    }
    if (!subject.trim()) {
      setErrorKey("subject");
      return;
    }
    if (!detailedDescription.trim()) {
      setErrorKey("desc");
      return;
    }

    setErrorKey("");
    setIsSubmitting(true);
    try {
      const created = await addComplaintRecord({
        fullName: fullName.trim(),
        emailAddress: email.trim(),
        phoneNumber: phone.trim(),
        address: address.trim(),
        complaintType,
        subject: subject.trim(),
        detailedDescription: detailedDescription.trim(),
        attachmentName: attachmentName || undefined,
      });
      setSubmittedRecord(created);
      setFullName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setSubject("");
      setDetailedDescription("");
      setAttachmentName("");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Failed to submit complaint.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const submittedCategoryLabel = submittedRecord
    ? t.categories.find((c) => c.value === submittedRecord.complaintType)?.label ??
      submittedRecord.complaintType
    : "";

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-[#fffdf6] border border-amber-200 p-6 space-y-3 shadow-sm">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0747a6]">
              {t.helpHeading}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {t.helpDesc}
            </p>
          </div>

          <div className="rounded-2xl bg-[#1a1f37] text-white p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-[#ffcb05]">
              <ShieldAlert className="size-5" />
              <h3 className="text-lg font-bold">{t.importantHeading}</h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-blue-100">
              {content.complaintInfoBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="text-[#ffcb05] font-bold">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <p className="pt-2 border-t border-white/15 inline-flex items-start gap-2 text-xs font-semibold text-emerald-300">
              <Lock className="size-3.5 shrink-0 mt-0.5" />
              <span>{t.privacyBadge}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-[#0747a6]/25 bg-[#e5f0ff]/60 p-5 space-y-2.5 shadow-2xs">
            <h3 className="text-sm font-bold text-[#0747a6]">
              {t.trackLinkTitle}
            </h3>
            <Link
              href="/track"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0747a6] hover:bg-[#018141] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <Search className="size-4" />
              <span>{t.trackLinkBtn}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="bg-[#ed1c24] text-white px-6 py-4">
            <h2 className="text-xl font-bold">{t.formTitle}</h2>
            <p className="text-xs text-red-100">
              {t.formSub}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-bold tracking-wider text-[#0747a6] border-b border-slate-200 pb-1.5">
                {t.secPersonal}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.address}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t.addressPlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold tracking-wider text-[#0747a6] border-b border-slate-200 pb-1.5">
                {t.secDetails}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.typeLabel}
                  </label>
                  <select
                    value={complaintType}
                    onChange={(e) =>
                      setComplaintType(e.target.value as ComplaintCategory)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  >
                    {t.categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.subjectLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.subjectPlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.descLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={detailedDescription}
                  onChange={(e) => setDetailedDescription(e.target.value)}
                  placeholder={t.descPlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.uploadLabel}
                </label>
                <label className="flex items-center justify-between gap-3 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 cursor-pointer hover:border-[#0747a6]">
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                    <FileUp className="size-4 text-[#0747a6]" />
                    {attachmentName
                      ? `${t.uploadAttachedPrefix} ${attachmentName}`
                      : t.uploadEmpty}
                  </span>
                  <span className="rounded bg-[#0747a6] px-3 py-1 text-xs font-bold text-white">
                    {t.chooseFile}
                  </span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.gif,.pdf,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-[#d71920]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#0747a6] hover:bg-[#018141] disabled:opacity-60 py-3 text-sm font-bold text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? locale === "te"
                  ? "నమోదు అవుతోంది..."
                  : "Submitting..."
                : t.submitBtn}
            </button>
          </form>
        </div>
      </div>

      {submittedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4 text-center">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                aria-label={t.closeLabel}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <CheckCircle2 className="size-14 text-[#00a651] mx-auto" />
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0747a6]">
              {t.modalTitle}
            </h3>
            <p className="text-sm text-slate-700">
              {t.modalDesc}
            </p>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
              <p>
                <strong>{t.refIdLabel}</strong> {submittedRecord.referenceId}
              </p>
              <p>
                <strong>{t.deptLabel}</strong> {submittedCategoryLabel}
              </p>
              {submittedRecord.attachmentName && (
                <p>
                  <strong>{t.attachedLabel}</strong> {submittedRecord.attachmentName}
                </p>
              )}
              <p className="pt-1 text-[11px] font-semibold text-[#018141]">
                {t.privacyBadge}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link
                href={`/track?ref=${encodeURIComponent(submittedRecord.referenceId)}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#018141] hover:bg-[#0747a6] py-2.5 text-xs sm:text-sm font-bold text-white transition-colors"
              >
                <Search className="size-4" />
                <span>{t.trackLinkBtn}</span>
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="flex-1 rounded-lg bg-[#0747a6] py-2.5 text-xs sm:text-sm font-bold text-white cursor-pointer"
              >
                {t.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
