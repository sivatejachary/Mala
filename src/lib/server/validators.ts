import type {
  CmsSectionKey,
  ComplaintRecord,
  ComplaintStatus,
  DonationRecord,
  DonationStatus,
  GalleryMediaItem,
  MemberRecord,
  MemberStatus,
  PortalRegion,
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

const REGIONS = new Set<PortalRegion>(["central", "telangana", "andhra_pradesh"]);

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
const BLOOD_GROUPS = new Set(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]);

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

/** Strips formatting (+91, spaces, hyphens) and returns 10-digit Indian phone if valid. */
export function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/** Strips spaces/dashes from Aadhaar input before 12-digit validation. */
export function normalizeAadhaarDigits(raw: string): string {
  return raw.replace(/[\s-]+/g, "").trim();
}

/** Validates calendar DD/MM/YYYY date strings cleanly. */
export function isValidDob(dob: string): boolean {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(dob.trim());
  if (!match) return false;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const currentYear = new Date().getFullYear();
  if (year < 1910 || year > currentYear - 5) return false;
  if (month < 1 || month > 12) return false;
  const maxDays = new Date(year, month, 0).getDate();
  return day >= 1 && day <= maxDays;
}

/** Checks whether an external URL host points to loopback, link-local, or private network space (SSRF defense). */
function isPrivateOrLoopbackHost(hostname: string): boolean {
  const h = hostname.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h === "::1" ||
    h === "0.0.0.0" ||
    h.endsWith(".local") ||
    h.endsWith(".internal") ||
    h === "metadata.google.internal"
  ) {
    return true;
  }
  const ipv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  if (!ipv4) return false;
  const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

/** Ensures links and media URLs never use unsafe schemes or private/loopback SSRF targets. */
export function isSafePortalUrl(
  rawUrl: string,
  options: { allowDataImage?: boolean; allowHash?: boolean } = {},
): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  if (options.allowHash && trimmed.startsWith("#")) return true;
  if (
    options.allowDataImage &&
    /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    if (isPrivateOrLoopbackHost(parsed.hostname)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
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
  const aadhaarNumber = normalizeAadhaarDigits(asTrimmedString(raw.aadhaarNumber));
  const designation = asTrimmedString(raw.designation);
  const phoneNumber = normalizePhoneDigits(asTrimmedString(raw.phoneNumber));
  const emailAddress = asTrimmedString(raw.emailAddress);
  const state = asTrimmedString(raw.state) || "Telangana";
  const district = asTrimmedString(raw.district);
  const mandal = asTrimmedString(raw.mandal);
  const village = asTrimmedString(raw.village);
  const fullAddress = asTrimmedString(raw.fullAddress);
  const photoDataUrl = asTrimmedString(raw.photoDataUrl);

  if (!fullName || fullName.length > 150) {
    return { ok: false, error: "Full name is required (max 150 characters)." };
  }
  if (!fatherHusbandName || fatherHusbandName.length > 150) {
    return { ok: false, error: "Father or husband name is required." };
  }
  if (!GENDERS.has(gender)) {
    return { ok: false, error: "Invalid gender value." };
  }
  if (!dateOfBirth || !isValidDob(dateOfBirth)) {
    return { ok: false, error: "Valid Date of Birth (DD/MM/YYYY) is required." };
  }
  if (!caste || caste.length > 80) {
    return { ok: false, error: "Caste field is required." };
  }
  if (!BLOOD_GROUPS.has(bloodGroup)) {
    return { ok: false, error: "Invalid blood group." };
  }
  if (!/^\d{12}$/.test(aadhaarNumber) || /^0{12}$/.test(aadhaarNumber)) {
    return { ok: false, error: "Aadhaar number must be a valid 12-digit number." };
  }
  if (!/^\d{10}$/.test(phoneNumber) || /^0{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be a valid 10-digit mobile number." };
  }
  if (designation.length > 180) {
    return { ok: false, error: "Designation is too long." };
  }
  if (emailAddress && (emailAddress.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress))) {
    return { ok: false, error: "Invalid email address." };
  }
  if (!district || !mandal || district.length > 100 || mandal.length > 100) {
    return { ok: false, error: "District and mandal are required." };
  }
  if (village.length > 120 || fullAddress.length > 400) {
    return { ok: false, error: "Address fields exceed allowed length." };
  }
  if (
    photoDataUrl &&
    (photoDataUrl.length > 3_500_000 ||
      !isSafePortalUrl(photoDataUrl, { allowDataImage: true }))
  ) {
    return { ok: false, error: "Uploaded photo format or size is invalid." };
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
  const phoneNumber = normalizePhoneDigits(asTrimmedString(raw.phoneNumber));
  const paymentMethod = asTrimmedString(
    raw.paymentMethod,
  ) as DonationRecord["paymentMethod"];
  const rawAmount = raw.amount;
  const amountText = typeof rawAmount === "string" ? rawAmount.trim() : String(rawAmount ?? "");
  const amount = typeof rawAmount === "number" ? rawAmount : Number(amountText);
  const notes = asTrimmedString(raw.notes);

  if (!fullName || fullName.length > 150) {
    return { ok: false, error: "Full name is required (max 150 characters)." };
  }
  if (!/^\d{10}$/.test(phoneNumber) || /^0{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be a valid 10-digit mobile number." };
  }
  if (emailAddress && (emailAddress.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress))) {
    return { ok: false, error: "Invalid email address." };
  }
  if (!PAYMENT_METHODS.has(paymentMethod)) {
    return { ok: false, error: "Invalid payment method." };
  }
  if (
    !Number.isInteger(amount) ||
    !/^\d{1,9}$/.test(amountText) ||
    amount < 1 ||
    amount > 100_000_000
  ) {
    return { ok: false, error: "Amount must be a whole integer between ₹1 and ₹10,00,00,000." };
  }
  if (notes.length > 500) {
    return { ok: false, error: "Notes must be 500 characters or fewer." };
  }

  return {
    ok: true,
    data: {
      fullName,
      emailAddress,
      phoneNumber,
      paymentMethod,
      amount,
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
  const phoneNumber = normalizePhoneDigits(asTrimmedString(raw.phoneNumber));
  const address = asTrimmedString(raw.address);
  const complaintType = asTrimmedString(
    raw.complaintType,
  ) as ComplaintRecord["complaintType"];
  const subject = asTrimmedString(raw.subject);
  const detailedDescription = asTrimmedString(raw.detailedDescription);
  const attachmentName = asTrimmedString(raw.attachmentName).slice(0, 180) || undefined;
  const attachmentDataUrl = asTrimmedString(raw.attachmentDataUrl) || undefined;

  if (!fullName || fullName.length > 150) {
    return { ok: false, error: "Full name is required (max 150 characters)." };
  }
  if (!/^\d{10}$/.test(phoneNumber) || /^0{10}$/.test(phoneNumber)) {
    return { ok: false, error: "Phone number must be a valid 10-digit mobile number." };
  }
  if (emailAddress && (emailAddress.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress))) {
    return { ok: false, error: "Invalid email address." };
  }
  if (address.length > 400) {
    return { ok: false, error: "Address exceeds 400 characters." };
  }
  if (!COMPLAINT_TYPES.has(complaintType)) {
    return { ok: false, error: "Invalid complaint category." };
  }
  if (!subject || subject.length > 220) {
    return { ok: false, error: "Subject is required (max 220 characters)." };
  }
  if (!detailedDescription || detailedDescription.length > 4000) {
    return { ok: false, error: "Detailed description is required (max 4000 characters)." };
  }
  if (attachmentDataUrl) {
    const attMatch =
      /^data:(image\/(?:jpeg|jpg|png|webp|gif)|application\/pdf|text\/plain);base64,([A-Za-z0-9+/=]+)$/i.exec(
        attachmentDataUrl,
      );
    if (!attMatch || attachmentDataUrl.length > 2_200_000) {
      return { ok: false, error: "Attachment file type or size is invalid (max 1.5 MB)." };
    }
    const attMime = attMatch[1].toLowerCase();
    const attBuf = Buffer.from(attMatch[2], "base64");
    const validMagic =
      attBuf.length > 0 &&
      attBuf.length <= 1_600_000 &&
      ((attMime === "application/pdf" && attBuf.subarray(0, 5).toString("ascii") === "%PDF-") ||
        ((attMime === "image/jpeg" || attMime === "image/jpg") &&
          attBuf.length >= 3 &&
          attBuf[0] === 0xff &&
          attBuf[1] === 0xd8 &&
          attBuf[2] === 0xff) ||
        (attMime === "image/png" &&
          attBuf.length >= 4 &&
          attBuf[0] === 0x89 &&
          attBuf[1] === 0x50 &&
          attBuf[2] === 0x4e &&
          attBuf[3] === 0x47) ||
        (attMime === "image/gif" &&
          (attBuf.subarray(0, 6).toString("ascii") === "GIF87a" ||
            attBuf.subarray(0, 6).toString("ascii") === "GIF89a")) ||
        (attMime === "image/webp" &&
          attBuf.length >= 12 &&
          attBuf.subarray(0, 4).toString("ascii") === "RIFF" &&
          attBuf.subarray(8, 12).toString("ascii") === "WEBP") ||
        (attMime === "text/plain" && !attBuf.includes(0x00)));
    if (!validMagic) {
      return { ok: false, error: "Attachment binary content does not match declared file type." };
    }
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
      attachmentDataUrl,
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
  const rawRegion = asTrimmedString(raw.region) as PortalRegion;
  const region: PortalRegion = REGIONS.has(rawRegion) ? rawRegion : "central";

  if (!title || title.length > 200) {
    return { ok: false, error: "Title is required." };
  }
  if (!src || !isSafePortalUrl(src, { allowDataImage: true })) {
    return { ok: false, error: "A valid media source URL is required." };
  }
  if (!isSafePortalUrl(thumbnail, { allowDataImage: true })) {
    return { ok: false, error: "Invalid thumbnail URL." };
  }

  return {
    ok: true,
    data: {
      title,
      category: type === "video" ? "Videos" : category,
      type,
      src,
      thumbnail,
      date,
      description,
      region,
    },
  };
}

const ARRAY_CMS_SECTIONS = new Set<CmsSectionKey>([
  "newsArticles",
  "governmentSchemes",
  "regionalInitiatives",
  "tickerHeadlines",
  "heroSlides",
  "keyLeaders",
  "importantPersons",
  "districtPresidents",
  "coreActivities",
  "knowledgeCentre",
  "googleForms",
  "ads",
]);

function hasUnsafeUrlsInValue(val: unknown, depth = 0): boolean {
  if (depth > 8 || val == null) return false;
  if (typeof val === "string") {
    return (
      /^\s*(javascript|vbscript):/i.test(val) ||
      /^\s*data:text\/html/i.test(val) ||
      /<\s*script\b/i.test(val) ||
      /\bon(error|load|click|mouseover)\s*=/i.test(val)
    );
  }
  if (Array.isArray(val)) {
    return val.some((item) => hasUnsafeUrlsInValue(item, depth + 1));
  }
  if (typeof val === "object") {
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype") {
        return true;
      }
      if (hasUnsafeUrlsInValue(v, depth + 1)) return true;
    }
  }
  return false;
}

export function isValidRecordId(id: string): boolean {
  return typeof id === "string" && /^[a-zA-Z0-9_-]{3,80}$/.test(id.trim());
}

export function validateCmsSectionPayload(
  section: CmsSectionKey,
  data: unknown,
): { ok: true } | { ok: false; error: string } {
  if (data === null || data === undefined) {
    return { ok: false, error: "Payload data is required." };
  }
  const serializedLen = Buffer.byteLength(JSON.stringify(data), "utf8");
  if (serializedLen > 512 * 1024) {
    return { ok: false, error: "CMS section payload exceeds maximum allowed size." };
  }
  if (hasUnsafeUrlsInValue(data)) {
    return { ok: false, error: "Payload contains an unsafe script pattern or URL scheme." };
  }
  if (ARRAY_CMS_SECTIONS.has(section)) {
    if (!Array.isArray(data)) {
      return { ok: false, error: `Section '${section}' must be an array.` };
    }
    return { ok: true };
  }
  if (typeof data !== "object" || Array.isArray(data)) {
    return { ok: false, error: `Section '${section}' must be an object.` };
  }
  return { ok: true };
}
