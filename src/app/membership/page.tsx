"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  IdCard,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { SiteShell } from "@/components/sites/malamahanadu/SiteShell";
import { PageBanner } from "@/components/sites/malamahanadu/PageBanner";
import { MembershipIdCard } from "@/components/sites/malamahanadu/MembershipIdCard";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  addMemberApplication,
  clearMembershipDraft,
  saveMembershipDraft,
  useLocale,
  useMembershipDraft,
  useRegion,
} from "@/lib/malamahanadu-store";
import {
  getPortalContent,
  getUiCopy,
  normalizeDesignationForLocale,
  normalizeDistrictForLocale,
  normalizeMandalForLocale,
  normalizeStateForLocale,
} from "@/lib/malamahanadu-i18n";
import {
  convertCompletedWordsToTelugu,
  hasLatinLetters,
  transliterateToTelugu,
} from "@/lib/telugu-transliterate";
import type { MemberRecord } from "@/types/malamahanadu";

interface DraftState {
  fullName: string;
  fatherHusbandName: string;
  gender: "Male" | "Female" | "Other";
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  caste: string;
  bloodGroup: string;
  aadhaarNumber: string;
  designation: string;
  phoneNumber: string;
  emailAddress: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  fullAddress: string;
}

const EMPTY_DRAFT: DraftState = {
  fullName: "",
  fatherHusbandName: "",
  gender: "Male",
  dobDay: "",
  dobMonth: "",
  dobYear: "",
  caste: "మాల",
  bloodGroup: "O+",
  aadhaarNumber: "",
  designation: "",
  phoneNumber: "",
  emailAddress: "",
  state: "",
  district: "",
  mandal: "",
  village: "",
  fullAddress: "",
};

const NAME_PATTERN = /^[\p{L}\p{M}\s.-]+$/u;

function isValidDobValues(dayStr: string, monthStr: string, yearStr: string): boolean {
  const day = Number(dayStr);
  const month = Number(monthStr);
  const year = Number(yearStr);
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return false;
  }
  const maxYear = new Date().getFullYear() - 10;
  if (year < 1900 || year > maxYear || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const check = new Date(Date.UTC(year, month - 1, day));
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day
  );
}

function compressMemberPhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      try {
        const maxW = 540;
        const maxH = 660;
        let width = img.naturalWidth || 400;
        let height = img.naturalHeight || 480;
        const scale = Math.min(1, maxW / width, maxH / height);
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(objectUrl);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Invalid image file"));
    };
    img.src = objectUrl;
  });
}

type ErrorKey =
  | ""
  | "photoSize"
  | "camera"
  | "fullName"
  | "fatherName"
  | "dob"
  | "caste"
  | "aadhaar"
  | "phone"
  | "districtMandal";

export default function MembershipPage() {
  const locale = useLocale();
  const region = useRegion();
  const t = getUiCopy(locale).membership;
  const content = getPortalContent(locale);

  const savedDraft = useMembershipDraft<Partial<DraftState>>(EMPTY_DRAFT);
  const rawForm: DraftState = { ...EMPTY_DRAFT, ...savedDraft };
  const defaultStateForRegion =
    region === "andhra_pradesh" ? t.stateValueAp : t.stateValue;
  const normalizedState = rawForm.state
    ? normalizeStateForLocale(rawForm.state, locale)
    : "";
  const activeState = content.membershipStates.includes(normalizedState)
    ? normalizedState
    : defaultStateForRegion;
  const isAndhraState =
    activeState === t.stateValueAp || activeState === "Andhra Pradesh";
  const availableDistricts = isAndhraState
    ? content.andhraPradeshDistricts
    : content.telanganaDistricts;
  const localizedDistrict = normalizeDistrictForLocale(rawForm.district, locale);
  const activeDistrict = availableDistricts.includes(localizedDistrict)
    ? localizedDistrict
    : "";
  const mandalsByDistrict = isAndhraState
    ? content.andhraPradeshMandalsByDistrict
    : content.telanganaMandalsByDistrict;

  const form: DraftState = {
    ...rawForm,
    caste:
      rawForm.caste === "మాల" || rawForm.caste === "Mala"
        ? t.casteDefault
        : rawForm.caste,
    designation:
      (rawForm.designation
        ? normalizeDesignationForLocale(rawForm.designation, locale)
        : "") || content.designations[0],
    state: activeState,
    district: activeDistrict,
    mandal: normalizeMandalForLocale(activeDistrict, rawForm.mandal, locale),
  };

  const [photoDataUrl, setPhotoDataUrl] = useState<string>("");
  const [cameraActive, setCameraActive] = useState(false);
  const [errorKey, setErrorKey] = useState<ErrorKey>("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [autoTelugu, setAutoTelugu] = useState(true);
  const [submittedMember, setSubmittedMember] = useState<MemberRecord | null>(null);

  const shouldTransliterate = locale === "te" && autoTelugu;

  const error =
    serverError ||
    (errorKey === "photoSize"
      ? t.errPhotoSize
      : errorKey === "camera"
        ? t.errCamera
        : errorKey === "fullName"
          ? t.errFullName
          : errorKey === "fatherName"
            ? t.errFatherName
            : errorKey === "dob"
              ? t.errDob
              : errorKey === "caste"
                ? t.errCaste
                : errorKey === "aadhaar"
                  ? t.errAadhaar
                  : errorKey === "phone"
                    ? t.errPhone
                    : errorKey === "districtMandal"
                      ? t.errDistrictMandal
                      : "");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCameraStream = () => {
    streamRef.current?.getTracks().forEach((tr) => tr.stop());
    streamRef.current = null;
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    };
  }, []);

  const updateField = <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
    const next: DraftState = { ...form, [key]: value };
    if (key === "state") {
      next.district = "";
      next.mandal = "";
    }
    if (key === "district") {
      next.mandal = "";
    }
    saveMembershipDraft(next);
  };

  const handleTeluguTextChange = (
    key: "fullName" | "fatherHusbandName" | "caste" | "village" | "fullAddress",
    value: string,
  ) => {
    const converted = shouldTransliterate
      ? convertCompletedWordsToTelugu(value)
      : value;
    updateField(key, converted);
  };

  const handleTeluguTextBlur = (
    key: "fullName" | "fatherHusbandName" | "caste" | "village" | "fullAddress",
  ) => {
    if (!shouldTransliterate) return;
    const current = form[key];
    if (hasLatinLetters(current)) {
      updateField(key, transliterateToTelugu(current));
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      setErrorKey("photoSize");
      return;
    }
    try {
      const compressed = await compressMemberPhotoFile(file);
      setPhotoDataUrl(compressed);
      setErrorKey("");
    } catch {
      if (file.size <= 1.5 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setPhotoDataUrl(reader.result);
            setErrorKey("");
          }
        };
        reader.readAsDataURL(file);
      } else {
        setErrorKey("photoSize");
      }
    }
  };

  const startCamera = async () => {
    try {
      stopCameraStream();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setErrorKey("");
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 50);
    } catch {
      setErrorKey("camera");
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const vw = video.videoWidth || 400;
    const vh = video.videoHeight || 480;
    const targetRatio = 5 / 6;
    let sx = 0;
    let sy = 0;
    let sWidth = vw;
    let sHeight = vh;
    if (vw / vh > targetRatio) {
      sWidth = Math.round(vh * targetRatio);
      sx = Math.round((vw - sWidth) / 2);
    } else {
      sHeight = Math.round(vw / targetRatio);
      sy = Math.round((vh - sHeight) / 2);
    }
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, sx, sy, sWidth, sHeight, 0, 0, canvas.width, canvas.height);
      setPhotoDataUrl(canvas.toDataURL("image/jpeg", 0.85));
    }
    stopCameraStream();
  };

  const availableMandals = form.district
    ? mandalsByDistrict[form.district] ?? []
    : [];

  const submitFullName = shouldTransliterate
    ? transliterateToTelugu(form.fullName.trim())
    : form.fullName.trim();
  const submitFatherName = shouldTransliterate
    ? transliterateToTelugu(form.fatherHusbandName.trim())
    : form.fatherHusbandName.trim();
  const submitCaste = shouldTransliterate
    ? transliterateToTelugu(form.caste.trim())
    : form.caste.trim();
  const submitVillage = shouldTransliterate
    ? transliterateToTelugu(form.village.trim())
    : form.village.trim();
  const submitFullAddress = shouldTransliterate
    ? transliterateToTelugu(form.fullAddress.trim())
    : form.fullAddress.trim();

  const previewMember: MemberRecord = submittedMember ?? {
    id: "preview",
    memberId: isAndhraState ? "MM-AP-STATE-PREVIEW" : "MM-TS-STATE-PREVIEW",
    fullName: submitFullName || t.previewFallbackName,
    fatherHusbandName: submitFatherName || t.previewFallbackFather,
    gender: form.gender,
    dateOfBirth:
      form.dobDay && form.dobMonth && form.dobYear
        ? `${form.dobDay}/${form.dobMonth}/${form.dobYear}`
        : "01/01/1990",
    caste: submitCaste || t.casteDefault,
    bloodGroup: form.bloodGroup || "O+",
    aadhaarNumber: form.aadhaarNumber || "000000000000",
    designation: form.designation || content.designations[0],
    phoneNumber: form.phoneNumber || "98XXXXXXXX",
    emailAddress: form.emailAddress,
    state: form.state || t.stateValue,
    district:
      form.district ||
      (isAndhraState ? t.previewFallbackDistrictAp : t.previewFallbackDistrict),
    mandal:
      form.mandal ||
      (isAndhraState ? t.previewFallbackMandalAp : t.previewFallbackMandal),
    village:
      submitVillage ||
      (isAndhraState ? t.previewFallbackVillageAp : t.previewFallbackVillage),
    fullAddress: submitFullAddress,
    photoDataUrl: photoDataUrl || SITE_ASSETS.logo,
    status: "pending",
    createdAt: "2026-01-01T00:00:00.000Z",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!submitFullName || !NAME_PATTERN.test(submitFullName)) {
      setErrorKey("fullName");
      return;
    }
    if (!submitFatherName || !NAME_PATTERN.test(submitFatherName)) {
      setErrorKey("fatherName");
      return;
    }
    if (
      !form.dobDay ||
      !form.dobMonth ||
      !form.dobYear ||
      !isValidDobValues(form.dobDay, form.dobMonth, form.dobYear)
    ) {
      setErrorKey("dob");
      return;
    }
    if (!submitCaste || !NAME_PATTERN.test(submitCaste)) {
      setErrorKey("caste");
      return;
    }
    const cleanAadhaar = form.aadhaarNumber.replace(/\D/g, "");
    if (!/^\d{12}$/.test(cleanAadhaar)) {
      setErrorKey("aadhaar");
      return;
    }
    const cleanPhone = form.phoneNumber.replace(/\D/g, "");
    if (!/^\d{10}$/.test(cleanPhone)) {
      setErrorKey("phone");
      return;
    }
    if (!form.district || !form.mandal) {
      setErrorKey("districtMandal");
      return;
    }

    setErrorKey("");
    setIsSubmitting(true);
    try {
      const record = await addMemberApplication({
        fullName: submitFullName,
        fatherHusbandName: submitFatherName,
        gender: form.gender,
        dateOfBirth: `${form.dobDay.padStart(2, "0")}/${form.dobMonth.padStart(2, "0")}/${form.dobYear}`,
        caste: submitCaste,
        bloodGroup: form.bloodGroup,
        aadhaarNumber: cleanAadhaar,
        designation: form.designation,
        phoneNumber: cleanPhone,
        emailAddress: form.emailAddress.trim(),
        state: form.state,
        district: form.district,
        mandal: form.mandal,
        village: submitVillage,
        fullAddress: submitFullAddress,
        photoDataUrl: photoDataUrl || "",
      });

      clearMembershipDraft();
      setSubmittedMember(record);
      setTimeout(() => {
        document.getElementById("id-card-preview")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : locale === "en"
            ? "Failed to submit application."
            : "దరఖాస్తును సమర్పించలేకపోయాము.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <div className="no-print">
        <PageBanner
          title={t.bannerTitle}
          subtitle={t.bannerSub}
          breadcrumb={t.breadcrumb}
          badge={t.badge}
        />
      </div>

      <div className="mx-auto max-w-[1240px] px-4 py-10 space-y-12">
        <section className="no-print space-y-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#0747a6]">
              {t.whyTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              {t.whySub}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {content.membershipWhyJoin.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-[#fffdf6] p-5 shadow-sm space-y-1.5"
              >
                <Users className="size-6 text-[#0747a6]" />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0747a6]">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="no-print lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="bg-[#0747a6] text-white px-6 py-4">
              <h2 className="text-xl font-bold">{t.formTitle}</h2>
              <p className="text-xs text-blue-100">
                {t.formSub}
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                  <h3 className="text-sm font-bold tracking-wider text-[#0747a6]">
                    {t.secPersonal}
                  </h3>
                  {locale === "te" && (
                    <button
                      type="button"
                      data-testid="toggle-auto-telugu"
                      onClick={() => setAutoTelugu((prev) => !prev)}
                      className={
                        autoTelugu
                          ? "inline-flex items-center rounded-full bg-[#018141] px-2.5 py-1 text-[11px] font-bold leading-none text-white cursor-pointer"
                          : "inline-flex items-center rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-bold leading-none text-slate-700 cursor-pointer"
                      }
                    >
                      {autoTelugu ? t.autoTeluguOn : t.autoTeluguOff}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      spellCheck={locale === "en"}
                      value={form.fullName}
                      onChange={(e) =>
                        handleTeluguTextChange("fullName", e.target.value)
                      }
                      onBlur={() => handleTeluguTextBlur("fullName")}
                      placeholder={t.fullNamePlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                    />
                    {shouldTransliterate && hasLatinLetters(form.fullName) && (
                      <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#018141] font-semibold">
                        <span>
                          {t.teluguLivePrefix} {transliterateToTelugu(form.fullName)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleTeluguTextBlur("fullName")}
                          className="underline cursor-pointer text-[#0747a6]"
                        >
                          {t.applyTeluguBtn}
                        </button>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.fatherName}
                    </label>
                    <input
                      type="text"
                      required
                      spellCheck={locale === "en"}
                      value={form.fatherHusbandName}
                      onChange={(e) =>
                        handleTeluguTextChange("fatherHusbandName", e.target.value)
                      }
                      onBlur={() => handleTeluguTextBlur("fatherHusbandName")}
                      placeholder={t.fatherPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                    />
                    {shouldTransliterate && hasLatinLetters(form.fatherHusbandName) && (
                      <p className="mt-1 text-[11px] text-[#018141] font-semibold">
                        {t.teluguLivePrefix} {transliterateToTelugu(form.fatherHusbandName)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.gender}
                    </label>
                    <select
                      value={form.gender}
                      onChange={(e) =>
                        updateField(
                          "gender",
                          e.target.value as DraftState["gender"],
                        )
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0747a6] focus:outline-none"
                    >
                      {t.genderOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.dob}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        required
                        value={form.dobDay}
                        onChange={(e) =>
                          updateField("dobDay", e.target.value.replace(/\D/g, "").slice(0, 2))
                        }
                        placeholder={t.dayPlaceholder}
                        className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-center"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        required
                        value={form.dobMonth}
                        onChange={(e) =>
                          updateField("dobMonth", e.target.value.replace(/\D/g, "").slice(0, 2))
                        }
                        placeholder={t.monthPlaceholder}
                        className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-center"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        required
                        value={form.dobYear}
                        onChange={(e) =>
                          updateField("dobYear", e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder={t.yearPlaceholder}
                        className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.caste}
                    </label>
                    <input
                      type="text"
                      required
                      spellCheck={locale === "en"}
                      value={form.caste}
                      onChange={(e) => handleTeluguTextChange("caste", e.target.value)}
                      onBlur={() => handleTeluguTextBlur("caste")}
                      placeholder={t.casteDefault}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.bloodGroup}
                    </label>
                    <select
                      value={form.bloodGroup}
                      onChange={(e) => updateField("bloodGroup", e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                        (bg) => (
                          <option key={bg} value={bg}>
                            {bg}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.aadhaar}
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      maxLength={12}
                      value={form.aadhaarNumber}
                      onChange={(e) =>
                        updateField("aadhaarNumber", e.target.value.replace(/\D/g, "").slice(0, 12))
                      }
                      placeholder={t.aadhaarPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div id="designations">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.designation}
                  </label>
                  <select
                    value={form.designation}
                    onChange={(e) => updateField("designation", e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {content.designationGroups.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.items.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold tracking-wider text-[#0747a6] border-b border-slate-200 pb-1.5">
                  {t.secContact}
                </h3>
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
                      value={form.phoneNumber}
                      onChange={(e) =>
                        updateField("phoneNumber", e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder={t.phonePlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.email}
                    </label>
                    <input
                      type="email"
                      value={form.emailAddress}
                      onChange={(e) =>
                        updateField("emailAddress", e.target.value)
                      }
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold tracking-wider text-[#0747a6] border-b border-slate-200 pb-1.5">
                  {t.secAddress}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.state}
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {content.membershipStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isAndhraState ? t.districtAp : t.district}
                    </label>
                    <select
                      required
                      value={form.district}
                      onChange={(e) => updateField("district", e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="">{t.selectDistrict}</option>
                      {availableDistricts.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.mandal}
                    </label>
                    <select
                      required
                      value={form.mandal}
                      disabled={!form.district}
                      onChange={(e) => updateField("mandal", e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
                    >
                      <option value="">
                        {form.district
                          ? t.selectMandal
                          : t.selectDistrictFirst}
                      </option>
                      {availableMandals.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.village}
                    </label>
                    <input
                      type="text"
                      spellCheck={locale === "en"}
                      value={form.village}
                      onChange={(e) =>
                        handleTeluguTextChange("village", e.target.value)
                      }
                      onBlur={() => handleTeluguTextBlur("village")}
                      placeholder={t.villagePlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.fullAddress}
                    </label>
                    <input
                      type="text"
                      spellCheck={locale === "en"}
                      value={form.fullAddress}
                      onChange={(e) =>
                        handleTeluguTextChange("fullAddress", e.target.value)
                      }
                      onBlur={() => handleTeluguTextBlur("fullAddress")}
                      placeholder={t.fullAddressPlaceholder}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold tracking-wider text-[#0747a6] border-b border-slate-200 pb-1.5">
                  {t.photoTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={startCamera}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0747a6] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    <Camera className="size-4" />
                    {t.takePhoto}
                  </button>
                  <label className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#0747a6] cursor-pointer">
                    <ImagePlus className="size-4 text-[#018141]" />
                    {t.chooseGallery}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-slate-500">
                    {t.photoHint}
                  </span>
                </div>

                {photoDataUrl && (
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5 max-w-xs">
                    <Image
                      src={photoDataUrl}
                      alt={locale === "en" ? "Selected member photo" : "ఎంచుకున్న ఫోటో"}
                      width={48}
                      height={56}
                      className="w-12 h-14 rounded object-cover object-top border border-slate-300 bg-white shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#018141]">
                        {locale === "en" ? "Photo Ready for ID Card" : "ఐడీ కార్డు కోసం ఫోటో సిద్ధంగా ఉంది"}
                      </p>
                      <button
                        type="button"
                        onClick={() => setPhotoDataUrl("")}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#d71920] hover:underline cursor-pointer"
                      >
                        <Trash2 className="size-3" />
                        <span>{locale === "en" ? "Remove Photo" : "ఫోటో తొలగించు"}</span>
                      </button>
                    </div>
                  </div>
                )}

                {cameraActive && (
                  <div className="rounded-xl border border-slate-200 p-3 bg-slate-900 space-y-2 max-w-xs">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full rounded-lg"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={capturePhoto}
                        className="flex-1 rounded-md bg-[#ffcb05] py-1.5 text-xs font-bold text-[#1a232c] cursor-pointer"
                      >
                        {t.clickPhoto}
                      </button>
                      <button
                        type="button"
                        onClick={stopCameraStream}
                        aria-label={locale === "en" ? "Cancel camera" : "కెమెరా మూసివేయి"}
                        className="inline-flex items-center justify-center rounded-md bg-white/15 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-[#d71920]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-[#018141] hover:bg-[#00a651] disabled:opacity-60 py-3 text-sm font-bold text-white transition-colors cursor-pointer"
              >
                {t.submitBtn}
              </button>
            </form>
          </div>

          <div id="id-card-preview" className="lg:col-span-5 space-y-6">
            {submittedMember && (
              <div className="no-print rounded-xl border-2 border-[#00a651] bg-emerald-50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[#018141] font-bold">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-5 shrink-0" />
                    <span>{t.successHeading}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMember(null);
                      setPhotoDataUrl("");
                    }}
                    className="text-[11px] font-bold text-[#0747a6] hover:underline cursor-pointer"
                  >
                    {locale === "en" ? "New Entry" : "కొత్త నమోదు"}
                  </button>
                </div>
                <p className="text-xs text-slate-700">
                  {t.successIdLabel}{" "}
                  <strong className="text-[#0747a6]">
                    {submittedMember.memberId}
                  </strong>{" "}
                  {t.successPendingNote}{" "}
                  <Link
                    href={`/verify/${encodeURIComponent(submittedMember.memberId)}`}
                    className="font-bold text-[#0747a6] underline"
                  >
                    {t.successVerifyLink}
                  </Link>
                  .
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-[#f4f6f9] p-5 space-y-4">
              <div className="no-print flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#0747a6] font-bold">
                  <IdCard className="size-5" />
                  <h3>{t.previewTitle}</h3>
                </div>
                <Link
                  href="/verify"
                  className="text-xs font-bold text-[#018141] hover:underline"
                >
                  {t.verifiedSampleLink}
                </Link>
              </div>
              <MembershipIdCard member={previewMember} />
            </div>

            <div className="no-print rounded-xl border border-slate-200 bg-white p-5 space-y-2">
              <h3 className="text-base font-bold text-[#0747a6]">
                {t.moreInfoHeading}
              </h3>
              <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <Phone className="size-4 text-[#018141]" />
                <a href={content.contact.phoneHref} className="hover:underline">
                  {content.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <Mail className="size-4 text-[#0747a6]" />
                <a
                  href={`mailto:${content.contact.membershipEmail}`}
                  className="hover:underline"
                >
                  {content.contact.membershipEmail}
                </a>
              </p>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <MapPin className="size-4 text-[#d71920] shrink-0 mt-0.5" />
                <span>{content.contact.membershipAddress}</span>
              </p>
            </div>

            <div
              id="organization-objective"
              className="no-print rounded-xl border border-blue-200 bg-[#e5f0ff]/45 p-5 space-y-1.5"
            >
              <h3 className="text-base font-bold text-[#0747a6]">
                {content.organizationObjective.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {content.organizationObjective.text}
              </p>
            </div>

            <div
              id="cancellation-rules"
              className="no-print rounded-xl border border-red-200 bg-red-50/60 p-5 space-y-2"
            >
              <div className="flex items-center gap-2 text-[#d71920] font-bold">
                <ShieldAlert className="size-4" />
                <h3 className="text-base">{t.rulesHeading}</h3>
              </div>
              <p className="text-xs text-slate-700">
                {t.rulesIntro}
              </p>
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                {content.cancellationRules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
