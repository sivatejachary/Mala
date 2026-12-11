import type {
  ComplaintRecord,
  ComplaintStatus,
  DonationRecord,
  DonationStatus,
  GalleryMediaItem,
  MemberRecord,
  MemberStatus,
} from "@/types/malamahanadu";

const MEMBER_STATUSES = new Set<MemberStatus>([
  "pending",
  "approved",
  "rejected",
  "cancelled",
]);

const DONATION_STATUSES = new Set<DonationStatus>([
  "pending",
  "verified",
  "acknowledged",
]);

const COMPLAINT_STATUSES = new Set<ComplaintStatus>([
  "pending",
  "in_progress",
  "resolved",
  "closed",
]);

const PAYMENT_METHODS = new Set<DonationRecord["paymentMethod"]>([
  "bank_transfer",
  "upi",
  "cash",
  "cheque",
  "online_payment",
]);

const COMPLAINT_TYPES = new Set<ComplaintRecord["complaintType"]>([
  "Healthcare",
  "Education",
  "Scholarship",
  "Employment",
  "Agriculture",
  "Infrastructure",
  "Social Welfare",
  "Other",
]);

const GENDERS = new Set<MemberRecord["gender"]>(["Male", "Female", "Other"]);

export function isValidMemberStatus(val: string): val is MemberStatus {
  return MEMBER_STATUSES.has(val as MemberStatus);
}

export function isValidDonationStatus(val: string): val is DonationStatus {
  return DONATION_STATUSES.has(val as DonationStatus);
}

export function isValidComplaintStatus(val: string): val is ComplaintStatus {
  return COMPLAINT_STATUSES.has(val as ComplaintStatus);
}

function asTrimmedString(val: unknown): string {
  return typeof val === "string" ? val.trim() : "";
}

export function validateMemberPayload(
  raw: Record<string, unknown>,
):
  | { ok: true; data: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt"> }
  | { ok: false; error: string } {
  const fullName = asTrimmedString(raw.fullName);
  const fatherHusbandName = asTrimmedString(raw.fatherHusbandName);
  const gender = asTrimmedString(raw.gender) as MemberRecord["gender"];
  const dateOfBirth = asTrimmedString(raw.dateOfBirth);
  const caste = asTrimmedString(raw.caste);
  const bloodGroup = asTrimmedString(raw.bloodGroup) || "O+";
  const aadhaarNumber = asTrimmedString(raw.aadhaarNumber);
  const designation = asTrimmedString(raw.designation);
  const phoneNumber = asTrimmedString(raw.phoneNumber);
  const emailAddress = asTrimmedString(raw.emailAddress);
  const state = asTrimmedString(raw.state) || "Telangana";
  const district = asTrimmedString(raw.district);
  const mandal = asTrimmedString(raw.mandal);
  const village = asTrimmedString(raw.village);
  const fullAddress = asTrimmedString(raw.fullAddress);
  const photoDataUrl = asTrimmedString(raw.photoDataUrl);

  if (!fullName || fullName.length > 150) {
    return { ok: false, error: "Full name is required." };
  }
  if (!fatherHusbandName || fatherHusbandName.length > 150) {
    return { ok: false, error: "Father or husband name is required." };
  }
  if (!GENDERS.has(gender)) {
    return { ok: false, error: "Invalid gender value." };
  }
  if (!dateOfBirth) {
    return { ok: false, error: "Date of birth is required." };
  }
  if (!caste) {
    return { ok: false, error: "Caste field is required." };
  }
  if (!/^\d{12}$/.test(aadhaarNumber)) {
    return { ok: false, error: "Aadhaar number must be exactly 12 digits." };
  }
  if (!/^\d{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be exactly 10 digits." };
  }
  if (!district || !mandal) {
    return { ok: false, error: "District and mandal are required." };
  }
  if (photoDataUrl.length > 6_000_000) {
    return { ok: false, error: "Uploaded photo exceeds size limit." };
  }

  return {
    ok: true,
    data: {
      fullName,
      fatherHusbandName,
      gender,
      dateOfBirth,
      caste,
      bloodGroup,
      aadhaarNumber,
      designation,
      phoneNumber,
      emailAddress,
      state,
      district,
      mandal,
      village,
      fullAddress,
      photoDataUrl,
    },
  };
}

export function validateDonationPayload(
  raw: Record<string, unknown>,
):
  | { ok: true; data: Omit<DonationRecord, "id" | "referenceId" | "status" | "createdAt"> }
  | { ok: false; error: string } {
  const fullName = asTrimmedString(raw.fullName);
  const emailAddress = asTrimmedString(raw.emailAddress);
  const phoneNumber = asTrimmedString(raw.phoneNumber);
  const paymentMethod = asTrimmedString(
    raw.paymentMethod,
  ) as DonationRecord["paymentMethod"];
  const amount = Number(raw.amount);
  const notes = asTrimmedString(raw.notes);

  if (!fullName) return { ok: false, error: "Full name is required." };
  if (!/^\d{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be exactly 10 digits." };
  }
  if (!PAYMENT_METHODS.has(paymentMethod)) {
    return { ok: false, error: "Invalid payment method." };
  }
  if (!Number.isFinite(amount) || amount < 1) {
    return { ok: false, error: "Amount must be at least 1." };
  }

  return {
    ok: true,
    data: {
      fullName,
      emailAddress,
      phoneNumber,
      paymentMethod,
      amount: Math.round(amount),
      notes,
    },
  };
}

export function validateComplaintPayload(
  raw: Record<string, unknown>,
):
  | { ok: true; data: Omit<ComplaintRecord, "id" | "referenceId" | "status" | "createdAt"> }
  | { ok: false; error: string } {
  const fullName = asTrimmedString(raw.fullName);
  const emailAddress = asTrimmedString(raw.emailAddress);
  const phoneNumber = asTrimmedString(raw.phoneNumber);
  const address = asTrimmedString(raw.address);
  const complaintType = asTrimmedString(
    raw.complaintType,
  ) as ComplaintRecord["complaintType"];
  const subject = asTrimmedString(raw.subject);
  const detailedDescription = asTrimmedString(raw.detailedDescription);
  const attachmentName = asTrimmedString(raw.attachmentName) || undefined;

  if (!fullName) return { ok: false, error: "Full name is required." };
  if (!/^\d{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be exactly 10 digits." };
  }
  if (!COMPLAINT_TYPES.has(complaintType)) {
    return { ok: false, error: "Invalid complaint category." };
  }
  if (!subject) return { ok: false, error: "Subject is required." };
  if (!detailedDescription) {
    return { ok: false, error: "Detailed description is required." };
  }

  return {
    ok: true,
    data: {
      fullName,
      emailAddress,
      phoneNumber,
      address,
      complaintType,
      subject,
      detailedDescription,
      attachmentName,
    },
  };
}

export function validateGalleryPayload(
  raw: Record<string, unknown>,
):
  | { ok: true; data: Omit<GalleryMediaItem, "id"> }
  | { ok: false; error: string } {
  const title = asTrimmedString(raw.title);
  const category = asTrimmedString(raw.category) || "Events";
  const type = asTrimmedString(raw.type) === "video" ? "video" : "image";
  const src = asTrimmedString(raw.src);
  const thumbnail = asTrimmedString(raw.thumbnail) || src;
  const date = asTrimmedString(raw.date) || "Dec 2026";
  const description = asTrimmedString(raw.description);

  if (!title) return { ok: false, error: "Title is required." };
  if (!src) return { ok: false, error: "Media source URL is required." };

  return {
    ok: true,
    data: {
      title,
      category,
      type,
      src,
      thumbnail,
      date,
      description,
    },
  };
}
