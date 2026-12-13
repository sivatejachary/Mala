"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  HeartPulse,
  Mail,
  Phone,
  QrCode,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary-url";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import {
  addDonationRecord,
  useLocale,
} from "@/lib/malamahanadu-store";
import {
  getPortalContent,
  getUiCopy,
} from "@/lib/malamahanadu-i18n";
import type { DonationRecord } from "@/types/malamahanadu";
import { cn } from "@/lib/utils";

type PaymentMethod = DonationRecord["paymentMethod"];

const IMPACT_ICONS = [GraduationCap, HeartPulse, Sparkles];

export default function DonationsPage() {
  const locale = useLocale();
  const t = getUiCopy(locale).donations;
  const content = getPortalContent(locale);
  const [paymentTab, setPaymentTab] = useState<PaymentMethod>("upi");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [errorKey, setErrorKey] = useState<"" | "name" | "phone" | "amount">("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<DonationRecord | null>(null);

  const error =
    serverError ||
    (errorKey === "name"
      ? t.errName
      : errorKey === "phone"
        ? t.errPhone
        : errorKey === "amount"
          ? t.errAmount
          : "");

  const handleTabSelect = (method: PaymentMethod) => {
    setPaymentTab(method);
    setPaymentMethod(method);
  };

  useEffect(() => {
    if (!submittedRecord) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSubmittedRecord(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [submittedRecord]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!fullName.trim()) {
      setErrorKey("name");
      return;
    }
    const cleanPhone = phone.replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanPhone)) {
      setErrorKey("phone");
      return;
    }
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 1 || numericAmount > 100_000_000) {
      setErrorKey("amount");
      return;
    }
    setErrorKey("");
    setIsSubmitting(true);
    try {
      const record = await addDonationRecord({
        fullName: fullName.trim(),
        emailAddress: email.trim(),
        phoneNumber: cleanPhone,
        paymentMethod,
        amount: numericAmount,
        notes: notes.trim(),
      });
      setSubmittedRecord(record);
      setFullName("");
      setEmail("");
      setPhone("");
      setAmount("");
      setNotes("");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Failed to save donation record.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <PageBanner
        title={t.bannerTitle}
        subtitle={t.bannerSub}
        breadcrumb={t.breadcrumb}
        badge={t.badge}
      />

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-10">
        <section className="space-y-4">
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6] text-center">
            {t.impactHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {content.donationImpactCards.map((card, idx) => {
              const Icon = IMPACT_ICONS[idx % IMPACT_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-[#fffdf6] p-6 shadow-sm space-y-2 text-center"
                >
                  <div className="mx-auto size-12 rounded-full bg-[#0747a6] text-[#ffcb05] inline-flex items-center justify-center">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0747a6]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600">{card.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="bg-[#0747a6] text-white px-5 py-3.5">
                <h2 className="text-lg font-bold">{t.bankHeading}</h2>
                <p className="text-xs text-blue-100">{t.bankSub}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-slate-200 bg-slate-50 text-[11px] font-bold">
                {t.tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab.id as PaymentMethod)}
                    className={cn(
                      "py-2.5 px-2 text-center transition-colors cursor-pointer border-b sm:border-b-0 border-slate-200/70",
                      idx === t.tabs.length - 1 && "col-span-2 sm:col-span-1",
                      paymentTab === tab.id
                        ? "bg-[#ffcb05] text-[#1a232c]"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 space-y-4">
                {paymentTab === "upi" && (
                  content.bankDetails.upiQrAsset || content.bankDetails.upiId ? (
                    <div className="text-center space-y-3">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e5f0ff] px-3 py-1.5 text-xs font-bold leading-none text-[#0747a6]">
                        <QrCode className="size-3.5 shrink-0" />
                        <span>{t.upiBadge}</span>
                      </div>
                      {content.bankDetails.upiQrAsset && (
                        <Image
                          src={optimizeCloudinaryImageUrl(content.bankDetails.upiQrAsset, 400)}
                          alt={locale === "en" ? "Mala Mahanadu UPI QR Code" : "మాల మహానాడు యూపీఐ క్యూఆర్ కోడ్"}
                          width={400}
                          height={400}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto w-52 h-52 object-contain rounded-xl border border-slate-200 p-2 bg-white shadow-xs"
                        />
                      )}
                      {content.bankDetails.upiId && (
                        <p className="text-sm font-bold text-[#1a232c]">
                          {t.upiLabel}{" "}
                          <span className="text-[#0747a6]">{content.bankDetails.upiId}</span>
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[#fffdf6] border border-dashed border-amber-300 p-6 text-center space-y-1.5">
                      <QrCode className="size-7 text-[#0747a6] mx-auto" />
                      <p className="text-sm font-bold text-[#0747a6]">
                        {locale === "en"
                          ? "Official UPI & QR Details Updating Soon"
                          : "అధికారిక యూపీఐ & క్యూఆర్ వివరాలు త్వరలో నవీకరించబడతాయి"}
                      </p>
                      <p className="text-xs text-slate-600">
                        {locale === "en"
                          ? "Please contact our office helpline below before sending contributions."
                          : "దయచేసి విరాళాల సమాచారం కోసం దిగువ కార్యాలయ హెల్ప్‌లైన్‌ను సంప్రదించండి."}
                      </p>
                    </div>
                  )
                )}

                {(paymentTab === "bank_transfer" || paymentTab === "online_payment") && (
                  content.bankDetails.bankName || content.bankDetails.accountNumber ? (
                    <div className="space-y-2.5 text-sm">
                      <div className="flex items-center gap-2 text-[#0747a6] font-bold mb-2">
                        <Building2 className="size-4" />
                        <span>{t.accInfoHeading}</span>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-3.5 space-y-1.5 border border-slate-200 text-xs sm:text-sm">
                        <p>
                          <strong>{t.bankNameLabel}</strong> {content.bankDetails.bankName}
                        </p>
                        <p>
                          <strong>{t.accNameLabel}</strong> {content.bankDetails.accountName}
                        </p>
                        <p>
                          <strong>{t.accNoLabel}</strong>{" "}
                          <span className="font-mono font-bold text-[#0747a6]">
                            {content.bankDetails.accountNumber}
                          </span>
                        </p>
                        <p>
                          <strong>{t.ifscLabel}</strong>{" "}
                          <span className="font-mono font-bold">
                            {content.bankDetails.ifscCode}
                          </span>
                        </p>
                        <p>
                          <strong>{t.branchLabel}</strong> {content.bankDetails.branch}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[#fffdf6] border border-dashed border-amber-300 p-6 text-center space-y-1.5">
                      <Building2 className="size-7 text-[#0747a6] mx-auto" />
                      <p className="text-sm font-bold text-[#0747a6]">
                        {locale === "en"
                          ? "Official Bank Account Details Updating Soon"
                          : "అధికారిక బ్యాంకు ఖాతా వివరాలు త్వరలో నవీకరించబడతాయి"}
                      </p>
                      <p className="text-xs text-slate-600">
                        {locale === "en"
                          ? "Official account number and IFSC details will appear here shortly."
                          : "సంస్థ అధికారిక బ్యాంకు ఖాతా నంబరు మరియు IFSC వివరాలు త్వరలో ఇక్కడ అందుబాటులో ఉంటాయి."}
                      </p>
                    </div>
                  )
                )}

                {paymentTab === "cheque" && (
                  content.bankDetails.chequePayableTo ? (
                    <div className="space-y-2 rounded-lg bg-[#fffdf6] p-4 border border-amber-200 text-sm">
                      <div className="flex items-center gap-2 font-bold text-[#0747a6]">
                        <CreditCard className="size-4" />
                        <span>{t.chequeHeading}</span>
                      </div>
                      <p className="text-slate-700">
                        <strong>{t.payableTo}</strong> {content.bankDetails.chequePayableTo}
                      </p>
                      <p className="text-slate-700">
                        <strong>{t.mailTo}</strong> {content.bankDetails.chequeMailTo}
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-[#fffdf6] border border-dashed border-amber-300 p-6 text-center space-y-1.5">
                      <CreditCard className="size-7 text-[#0747a6] mx-auto" />
                      <p className="text-sm font-bold text-[#0747a6]">
                        {locale === "en"
                          ? "Official Cheque Instructions Updating Soon"
                          : "చెక్ / డిడి వివరాలు త్వరలో నవీకరించబడతాయి"}
                      </p>
                    </div>
                  )
                )}

                {paymentTab === "cash" && (
                  <div className="space-y-2 rounded-lg bg-[#fffdf6] p-4 border border-amber-200 text-sm">
                    <div className="flex items-center gap-2 font-bold text-[#018141]">
                      <Wallet className="size-4" />
                      <span>{t.cashHeading}</span>
                    </div>
                    <p className="text-slate-700">
                      {t.cashTextPrefix} {content.contact.address} {t.cashTextSuffix}
                    </p>
                  </div>
                )}

                {content.bankDetails.paymentInstructions.length > 0 && (
                  <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs text-slate-600">
                    {content.bankDetails.paymentInstructions.map((note, idx) => (
                      <p key={idx}>• {note}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-[#1a1f37] text-white p-5 space-y-2">
              <h3 className="text-base font-bold text-[#ffcb05]">{t.helpHeading}</h3>
              <p className="text-xs text-blue-100">
                {t.helpSub}
              </p>
              <div className="space-y-1 text-sm">
                <a
                  href={content.contact.phoneHref}
                  className="flex items-center gap-2 hover:text-[#ffcb05]"
                >
                  <Phone className="size-4 text-[#ffcb05]" />
                  {content.contact.phone}
                </a>
                <a
                  href={`mailto:${content.contact.generalEmail}`}
                  className="flex items-center gap-2 hover:text-[#ffcb05]"
                >
                  <Mail className="size-4 text-[#ffcb05]" />
                  {content.contact.generalEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="bg-[#00a651] text-white px-6 py-4">
              <h2 className="text-xl font-bold">{t.formTitle}</h2>
              <p className="text-xs text-emerald-50">
                {t.formSub}
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="p-6 space-y-4">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.phone}
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="9876543210"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={locale === "en" ? "your.email@example.com" : "మీరు@example.com"}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.method}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      handleTabSelect(e.target.value as PaymentMethod)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  >
                    {t.methodOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.amount}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100000000}
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={t.amountPlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[100, 500, 1000, 2500, 5000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(String(preset))}
                        className={cn(
                          "rounded-md border px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer",
                          amount === String(preset)
                            ? "border-[#0747a6] bg-[#0747a6] text-white"
                            : "border-slate-300 bg-slate-50 text-slate-700 hover:border-[#0747a6]",
                        )}
                      >
                        ₹{preset.toLocaleString("en-IN")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t.notes}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0747a6] focus:outline-none"
                />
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
        </section>
      </div>

      {submittedRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.modalTitle}
          onClick={() => setSubmittedRecord(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4 text-center"
          >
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
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 space-y-1">
              <p>
                <strong>{t.refIdLabel}</strong> {submittedRecord.referenceId}
              </p>
              <p>
                <strong>{t.donorLabel}</strong> {submittedRecord.fullName} — ₹
                {submittedRecord.amount.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedRecord(null)}
              className="w-full rounded-lg bg-[#0747a6] py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              {t.closeLabel}
            </button>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
