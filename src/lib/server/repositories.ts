import { getDb } from "@/lib/server/db";
import { INITIAL_POLL } from "@/lib/malamahanadu-data";
import type {
  ApplicationTrackingResult,
  CmsOverridesState,
  CmsSectionKey,
  ComplaintRecord,
  ComplaintStatus,
  DonationRecord,
  DonationStatus,
  GalleryMediaItem,
  MemberRecord,
  MemberStatus,
  PollConfigState,
  PollOption,
  PortalLocale,
  PortalRegion,
} from "@/types/malamahanadu";

interface MemberRow {
  id: string;
  member_id: string;
  full_name: string;
  father_husband_name: string;
  gender: "Male" | "Female" | "Other";
  date_of_birth: string;
  caste: string;
  blood_group: string;
  aadhaar_number: string;
  designation: string;
  phone_number: string;
  email_address: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  full_address: string;
  photo_data_url: string;
  status: MemberStatus;
  created_at: string;
}

interface DonationRow {
  id: string;
  reference_id: string;
  full_name: string;
  email_address: string;
  phone_number: string;
  payment_method: DonationRecord["paymentMethod"];
  amount: number;
  notes: string;
  status: DonationStatus;
  created_at: string;
}

interface ComplaintRow {
  id: string;
  reference_id: string;
  full_name: string;
  email_address: string;
  phone_number: string;
  address: string;
  complaint_type: ComplaintRecord["complaintType"];
  subject: string;
  detailed_description: string;
  attachment_name: string | null;
  attachment_data_url?: string;
  status: ComplaintStatus;
  assigned_unit?: string;
  action_note?: string;
  updated_at?: string;
  created_at: string;
}

interface GalleryRow {
  id: string;
  title: string;
  category: string;
  type: GalleryMediaItem["type"];
  src: string;
  thumbnail: string;
  date: string;
  description: string;
  region?: PortalRegion;
  updated_at?: string;
}

const AUTO_STAGE_NOTES = new Set([
  "Application registered cleanly. Initial document verification queued.",
  "Application recorded and queued for verification.",
  "Assigned reviewer is verifying supporting documents and coordinating next steps.",
  "Necessary support or institutional follow-up action has been completed.",
  "Case closed after verification and resolution.",
]);

function mapMemberRow(r: MemberRow): MemberRecord {
  return {
    id: r.id,
    memberId: r.member_id,
    fullName: r.full_name,
    fatherHusbandName: r.father_husband_name,
    gender: r.gender,
    dateOfBirth: r.date_of_birth,
    caste: r.caste,
    bloodGroup: r.blood_group,
    aadhaarNumber: r.aadhaar_number,
    designation: r.designation,
    phoneNumber: r.phone_number,
    emailAddress: r.email_address,
    state: r.state,
    district: r.district,
    mandal: r.mandal,
    village: r.village,
    fullAddress: r.full_address,
    photoDataUrl: r.photo_data_url,
    status: r.status,
    createdAt: r.created_at,
  };
}

function mapDonationRow(r: DonationRow): DonationRecord {
  return {
    id: r.id,
    referenceId: r.reference_id,
    fullName: r.full_name,
    emailAddress: r.email_address,
    phoneNumber: r.phone_number,
    paymentMethod: r.payment_method,
    amount: Number(r.amount),
    notes: r.notes,
    status: r.status,
    createdAt: r.created_at,
  };
}

function mapComplaintRow(r: ComplaintRow): ComplaintRecord {
  return {
    id: r.id,
    referenceId: r.reference_id,
    fullName: r.full_name,
    emailAddress: r.email_address,
    phoneNumber: r.phone_number,
    address: r.address,
    complaintType: r.complaint_type,
    subject: r.subject,
    detailedDescription: r.detailed_description,
    attachmentName: r.attachment_name ?? undefined,
    attachmentDataUrl: r.attachment_data_url || undefined,
    status: r.status,
    assignedUnit: r.assigned_unit || "24/7 Monitoring & Support Cell",
    actionNote: r.action_note || "",
    updatedAt: r.updated_at || r.created_at,
    createdAt: r.created_at,
  };
}

function mapGalleryRow(r: GalleryRow): GalleryMediaItem & { updatedAt?: string } {
  return {
    id: r.id,
    title: r.title,
    category: r.category,
    type: r.type,
    src: r.src,
    thumbnail: r.thumbnail,
    date: r.date,
    description: r.description,
    region: r.region || "central",
    ...(r.updated_at ? { updatedAt: r.updated_at } : {}),
  };
}

/**
 * Atomically allocates a monotonic sequence number inside SQLite using existing
 * maximum numeric ID suffixes + persistent sequence table so deletes never cause ID collisions.
 */
function allocateNextSequence(
  seqName: "members" | "donations" | "complaints",
  table: "members" | "donations" | "complaints",
  _column: "member_id" | "reference_id",
  fallbackStart: number,
): number {
  const db = getDb();
  db.exec("BEGIN IMMEDIATE;");
  try {
    const seqRow = db
      .prepare("SELECT value FROM sequences WHERE name = ?")
      .get(seqName) as { value?: number } | undefined;

    const querySql =
      table === "members"
        ? "SELECT member_id AS code FROM members"
        : table === "donations"
          ? "SELECT reference_id AS code FROM donations"
          : "SELECT reference_id AS code FROM complaints";
    const rows = db.prepare(querySql).all() as unknown as { code: string }[];

    let maxExisting = fallbackStart - 1;
    for (const r of rows) {
      const m = /(\d+)$/.exec(r.code || "");
      if (m) {
        const num = Number.parseInt(m[1], 10);
        if (Number.isFinite(num) && num > maxExisting) {
          maxExisting = num;
        }
      }
    }

    const nextValue = Math.max(Number(seqRow?.value ?? 0) + 1, maxExisting + 1, fallbackStart);
    db.prepare(
      `INSERT INTO sequences (name, value) VALUES (?, ?)
       ON CONFLICT(name) DO UPDATE SET value = excluded.value`,
    ).run(seqName, nextValue);
    db.exec("COMMIT;");
    return nextValue;
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
}

export function maskAadhaar(aadhaar: string): string {
  const tail = aadhaar.slice(-4);
  return `********${tail}`;
}

export function maskPhone(phone: string): string {
  if (!phone || phone.length < 4) return "**********";
  return `******${phone.slice(-4)}`;
}

/** Projects only public verification fields so sensitive PII stays protected on public lookups. */
export function toPublicVerifiedMember(member: MemberRecord): MemberRecord {
  return {
    id: member.id,
    memberId: member.memberId,
    fullName: member.fullName,
    fatherHusbandName: member.fatherHusbandName,
    gender: member.gender,
    dateOfBirth: "",
    caste: "",
    bloodGroup: member.bloodGroup,
    aadhaarNumber: maskAadhaar(member.aadhaarNumber),
    designation: member.designation,
    phoneNumber: maskPhone(member.phoneNumber),
    emailAddress: "",
    state: member.state,
    district: member.district,
    mandal: member.mandal,
    village: member.village,
    fullAddress: "",
    photoDataUrl: member.photoDataUrl,
    status: member.status,
    createdAt: member.createdAt,
  };
}

export function listMembers(): MemberRecord[] {
  const rows = getDb()
    .prepare("SELECT * FROM members ORDER BY created_at DESC")
    .all() as unknown as MemberRow[];
  return rows.map(mapMemberRow);
}

export function findMemberByVerifyId(queryId: string): MemberRecord | null {
  const clean = queryId.trim().toUpperCase();
  const normalized = clean
    .replace(/^MEM/, "MM-TS-STATE-")
    .replace(/^MMN/, "MM-TS-STATE-");

  const row = getDb()
    .prepare(
      "SELECT * FROM members WHERE UPPER(member_id) = ? OR UPPER(member_id) = ? LIMIT 1",
    )
    .get(clean, normalized) as MemberRow | undefined;

  return row ? mapMemberRow(row) : null;
}

export function findActiveMemberByAadhaar(aadhaar: string): MemberRecord | null {
  const clean = aadhaar.trim();
  const row = getDb()
    .prepare(
      "SELECT * FROM members WHERE aadhaar_number = ? AND status IN ('pending', 'approved') LIMIT 1",
    )
    .get(clean) as MemberRow | undefined;
  return row ? mapMemberRow(row) : null;
}

export function createMember(
  input: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt">,
): MemberRecord {
  const db = getDb();
  const seqNum = allocateNextSequence("members", "members", "member_id", 1);
  const nextSeq = String(seqNum).padStart(4, "0");
  const suffix = Math.floor(100 + Math.random() * 900);
  const stateCode =
    input.state === "ఆంధ్రప్రదేశ్" || input.state === "Andhra Pradesh"
      ? "AP"
      : "TS";
  const record: MemberRecord = {
    ...input,
    photoDataUrl: input.photoDataUrl || "",
    id: `mem-${Date.now()}-${suffix}`,
    memberId: `MM-${stateCode}-STATE-${nextSeq}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  db.prepare(`
    INSERT INTO members (
      id, member_id, full_name, father_husband_name, gender, date_of_birth,
      caste, blood_group, aadhaar_number, designation, phone_number,
      email_address, state, district, mandal, village, full_address,
      photo_data_url, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.memberId,
    record.fullName,
    record.fatherHusbandName,
    record.gender,
    record.dateOfBirth,
    record.caste,
    record.bloodGroup,
    record.aadhaarNumber,
    record.designation,
    record.phoneNumber,
    record.emailAddress,
    record.state,
    record.district,
    record.mandal,
    record.village,
    record.fullAddress,
    record.photoDataUrl,
    record.status,
    record.createdAt,
  );

  return record;
}

export function setMemberStatus(id: string, status: MemberStatus): MemberRecord | null {
  const db = getDb();
  const res = db
    .prepare("UPDATE members SET status = ? WHERE id = ?")
    .run(status, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM members WHERE id = ?")
    .get(id) as MemberRow | undefined;
  return row ? mapMemberRow(row) : null;
}

export function removeMember(id: string): boolean {
  const res = getDb().prepare("DELETE FROM members WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function listDonations(): DonationRecord[] {
  const rows = getDb()
    .prepare("SELECT * FROM donations ORDER BY created_at DESC")
    .all() as unknown as DonationRow[];
  return rows.map(mapDonationRow);
}

export function createDonation(
  input: Omit<DonationRecord, "id" | "referenceId" | "status" | "createdAt">,
): DonationRecord {
  const db = getDb();
  const nextSeq = allocateNextSequence("donations", "donations", "reference_id", 101);
  const record: DonationRecord = {
    ...input,
    id: `don-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    referenceId: `MM-DON-2026-${nextSeq}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  db.prepare(`
    INSERT INTO donations (
      id, reference_id, full_name, email_address, phone_number,
      payment_method, amount, notes, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.referenceId,
    record.fullName,
    record.emailAddress,
    record.phoneNumber,
    record.paymentMethod,
    record.amount,
    record.notes,
    record.status,
    record.createdAt,
  );

  return record;
}

export function setDonationStatus(
  id: string,
  status: DonationStatus,
): DonationRecord | null {
  const db = getDb();
  const res = db
    .prepare("UPDATE donations SET status = ? WHERE id = ?")
    .run(status, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM donations WHERE id = ?")
    .get(id) as DonationRow | undefined;
  return row ? mapDonationRow(row) : null;
}

export function removeDonation(id: string): boolean {
  const res = getDb().prepare("DELETE FROM donations WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function listComplaints(): ComplaintRecord[] {
  const rows = getDb()
    .prepare("SELECT * FROM complaints ORDER BY created_at DESC")
    .all() as unknown as ComplaintRow[];
  return rows.map(mapComplaintRow);
}

export function createComplaint(
  input: Omit<ComplaintRecord, "id" | "referenceId" | "status" | "createdAt">,
): ComplaintRecord {
  const db = getDb();
  const nextSeq = allocateNextSequence("complaints", "complaints", "reference_id", 401);
  const now = new Date().toISOString();
  const defaultUnit =
    input.complaintType === "Education" || input.complaintType === "Scholarship"
      ? "Education Cell & Monitoring Desk"
      : input.complaintType === "Employment"
        ? "Employment & Legal Aid Wing"
        : input.complaintType === "Agriculture"
          ? "Rural & Farmer Support Cell"
          : input.complaintType === "Healthcare"
            ? "Medical & Welfare Confidential Desk"
            : "24/7 Monitoring & Support Cell";
  const record: ComplaintRecord = {
    ...input,
    id: `cmp-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    referenceId: `MM-CMP-2026-${nextSeq}`,
    status: "pending",
    assignedUnit: defaultUnit,
    actionNote: "Application recorded and queued for verification.",
    updatedAt: now,
    createdAt: now,
  };

  db.prepare(`
    INSERT INTO complaints (
      id, reference_id, full_name, email_address, phone_number, address,
      complaint_type, subject, detailed_description, attachment_name, attachment_data_url,
      status, assigned_unit, action_note, updated_at, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.referenceId,
    record.fullName,
    record.emailAddress,
    record.phoneNumber,
    record.address,
    record.complaintType,
    record.subject,
    record.detailedDescription,
    record.attachmentName ?? null,
    record.attachmentDataUrl ?? "",
    record.status,
    record.assignedUnit ?? defaultUnit,
    record.actionNote ?? "",
    now,
    record.createdAt,
  );

  return record;
}

export function setComplaintStatus(
  id: string,
  status: ComplaintStatus,
  assignedUnit?: string,
  actionNote?: string,
): ComplaintRecord | null {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM complaints WHERE id = ?")
    .get(id) as ComplaintRow | undefined;
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextUnit = assignedUnit?.trim() || existing.assigned_unit || "24/7 Monitoring & Support Cell";
  const defaultStageNote =
    status === "pending"
      ? "Application recorded and queued for verification."
      : status === "in_progress"
        ? "Assigned reviewer is verifying supporting documents and coordinating next steps."
        : status === "resolved"
          ? "Necessary support or institutional follow-up action has been completed."
          : "Case closed after verification and resolution.";

  const existingIsAuto = !existing.action_note || AUTO_STAGE_NOTES.has(existing.action_note.trim());
  const nextNote =
    actionNote !== undefined && actionNote.trim().length > 0
      ? actionNote.trim()
      : existingIsAuto
        ? defaultStageNote
        : existing.action_note || defaultStageNote;

  db.prepare(
    "UPDATE complaints SET status = ?, assigned_unit = ?, action_note = ?, updated_at = ? WHERE id = ?",
  ).run(status, nextUnit, nextNote, now, id);

  const row = db
    .prepare("SELECT * FROM complaints WHERE id = ?")
    .get(id) as ComplaintRow | undefined;
  return row ? mapComplaintRow(row) : null;
}

export function trackComplaintStatus(
  referenceId: string,
  phoneNumber: string,
): ApplicationTrackingResult | null {
  const cleanRef = referenceId.trim().toUpperCase();
  const cleanPhone = phoneNumber.trim();
  if (!cleanRef || !/^\d{10}$/.test(cleanPhone)) return null;

  const row = getDb()
    .prepare(
      `SELECT reference_id, complaint_type, status, assigned_unit, action_note, updated_at, created_at
       FROM complaints
       WHERE UPPER(reference_id) = ? AND phone_number = ?
       LIMIT 1`,
    )
    .get(cleanRef, cleanPhone) as
    | {
        reference_id: string;
        complaint_type: ComplaintRecord["complaintType"];
        status: ComplaintStatus;
        assigned_unit?: string;
        action_note?: string;
        updated_at?: string;
        created_at: string;
      }
    | undefined;

  if (!row) return null;

  const hasCustomActionNote =
    Boolean(row.action_note?.trim()) && !AUTO_STAGE_NOTES.has(row.action_note!.trim());

  const currentStageIndex: 1 | 2 | 3 | 4 =
    row.status === "resolved" || row.status === "closed"
      ? 4
      : row.status === "in_progress"
        ? hasCustomActionNote
          ? 3
          : 2
        : 1;

  const fallbackActionMap: Record<ComplaintStatus, string> = {
    pending: "Application recorded and queued for verification.",
    in_progress: "Assigned reviewer is verifying supporting documents and coordinating next steps.",
    resolved: "Necessary support or institutional follow-up action has been completed.",
    closed: "Case closed after verification and resolution.",
  };

  return {
    referenceId: row.reference_id,
    category: row.complaint_type,
    status: row.status,
    currentStageIndex,
    assignedUnit: row.assigned_unit || "24/7 Monitoring & Support Cell",
    actionNote: row.action_note?.trim() || fallbackActionMap[row.status],
    submittedDate: row.created_at,
    updatedDate: row.updated_at || row.created_at,
  };
}

export function removeComplaint(id: string): boolean {
  const res = getDb().prepare("DELETE FROM complaints WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function listGalleryItems(): GalleryMediaItem[] {
  const rows = getDb()
    .prepare("SELECT * FROM gallery_items ORDER BY created_at DESC")
    .all() as unknown as GalleryRow[];
  return rows.map(mapGalleryRow);
}

export function createGalleryItem(
  item: Omit<GalleryMediaItem, "id">,
): GalleryMediaItem {
  const db = getDb();
  const now = new Date().toISOString();
  const record: GalleryMediaItem & { updatedAt: string } = {
    ...item,
    region: item.region || "central",
    id: `gal-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    updatedAt: now,
  };
  db.prepare(`
    INSERT INTO gallery_items (
      id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.title,
    record.category,
    record.type,
    record.src,
    record.thumbnail,
    record.date,
    record.description,
    record.region ?? "central",
    now,
    now,
  );
  return record;
}

export function updateGalleryItem(
  id: string,
  item: Omit<GalleryMediaItem, "id">,
): GalleryMediaItem | null {
  const db = getDb();
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `UPDATE gallery_items
       SET title = ?, category = ?, type = ?, src = ?, thumbnail = ?, date = ?, description = ?, region = ?, updated_at = ?
       WHERE id = ?`,
    )
    .run(
      item.title,
      item.category,
      item.type,
      item.src,
      item.thumbnail,
      item.date,
      item.description,
      item.region || "central",
      now,
      id,
    );
  if (Number(res.changes) === 0) return null;
  const row = db
    .prepare("SELECT * FROM gallery_items WHERE id = ?")
    .get(id) as GalleryRow | undefined;
  return row ? mapGalleryRow(row) : null;
}

export function removeGalleryItem(id: string): boolean {
  const res = getDb().prepare("DELETE FROM gallery_items WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function getCmsOverrides(): CmsOverridesState {
  const rows = getDb()
    .prepare("SELECT locale, section, payload_json FROM site_content")
    .all() as unknown as {
    locale: PortalLocale;
    section: CmsSectionKey;
    payload_json: string;
  }[];

  const state: CmsOverridesState = { te: {}, en: {} };
  for (const row of rows) {
    if (row.locale !== "te" && row.locale !== "en") continue;
    try {
      (state[row.locale] as Record<string, unknown>)[row.section] = JSON.parse(
        row.payload_json,
      );
    } catch {
      // Ignore malformed stored section JSON
    }
  }
  return state;
}

export function upsertCmsSection(
  locale: PortalLocale,
  section: CmsSectionKey,
  data: unknown,
): CmsOverridesState {
  getDb()
    .prepare(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(locale, section)
       DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
    )
    .run(locale, section, JSON.stringify(data), new Date().toISOString());
  return getCmsOverrides();
}

export function resetCmsSection(
  locale: PortalLocale,
  section: CmsSectionKey,
): CmsOverridesState {
  getDb()
    .prepare("DELETE FROM site_content WHERE locale = ? AND section = ?")
    .run(locale, section);
  return getCmsOverrides();
}

export function listPollOptions(): PollOption[] {
  const rows = getDb()
    .prepare("SELECT id, label, label_en, votes FROM poll_options ORDER BY sort_order ASC")
    .all() as unknown as { id: string; label: string; label_en?: string; votes: number }[];
  return rows.map((r) => ({
    id: r.id,
    label: r.label,
    ...(r.label_en ? { labelEn: r.label_en } : {}),
    votes: Number(r.votes),
  }));
}

export function getPollState(): PollConfigState {
  const db = getDb();
  const options = listPollOptions();
  const row = db
    .prepare(
      "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'poll_meta'",
    )
    .get() as { payload_json?: string } | undefined;

  let question = options.length > 0 ? INITIAL_POLL.question : "";
  let questionTe = options.length > 0 ? INITIAL_POLL.questionTe : "";
  let active = options.length > 0;
  let version = 1;

  if (row?.payload_json) {
    try {
      const parsed = JSON.parse(row.payload_json) as {
        question?: string;
        questionTe?: string;
        active?: boolean;
        version?: number;
      };
      question = parsed.question || "";
      questionTe = parsed.questionTe || "";
      active = parsed.active !== false;
      version = typeof parsed.version === "number" && parsed.version > 0 ? parsed.version : 1;
    } catch {
      // Fallback to empty defaults
    }
  }

  return {
    version,
    question,
    questionTe,
    active,
    options,
  };
}

export function saveAdminPoll(input: {
  question: string;
  questionTe: string;
  active: boolean;
  options: { id?: string; label: string; labelEn?: string }[];
  resetVotes?: boolean;
}): PollConfigState {
  const db = getDb();
  const usedIds = new Set<string>();
  const cleanOptions: { id: string; label: string; labelEn: string }[] = [];

  input.options.forEach((opt, idx) => {
    const label = opt.label.trim();
    if (!label) return;
    let candidate = (opt.id || `opt-${idx + 1}`).trim() || `opt-${idx + 1}`;
    while (usedIds.has(candidate)) {
      candidate = `opt-${idx + 1}-${Math.floor(100 + Math.random() * 900)}`;
    }
    usedIds.add(candidate);
    cleanOptions.push({
      id: candidate,
      label,
      labelEn: (opt.labelEn || "").trim(),
    });
  });

  const currentMeta = getPollState();
  const nextVersion = input.resetVotes
    ? Date.now()
    : currentMeta.version ?? 1;

  const existingVotes = new Map(
    listPollOptions().map((o) => [o.id, o.votes]),
  );

  db.exec("BEGIN IMMEDIATE;");
  try {
    db.prepare(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'poll_meta', ?, ?)
       ON CONFLICT(locale, section)
       DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
    ).run(
      JSON.stringify({
        question: input.question.trim(),
        questionTe: input.questionTe.trim(),
        active: Boolean(input.active),
        version: nextVersion,
      }),
      new Date().toISOString(),
    );

    db.exec("DELETE FROM poll_options;");
    const insertOpt = db.prepare(
      "INSERT INTO poll_options (id, label, label_en, votes, sort_order) VALUES (?, ?, ?, ?, ?)",
    );
    cleanOptions.forEach((opt, idx) => {
      const votes = input.resetVotes ? 0 : (existingVotes.get(opt.id) ?? 0);
      insertOpt.run(opt.id, opt.label, opt.labelEn, votes, idx);
    });
    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }

  return getPollState();
}

export function resetPollVotes(): PollConfigState {
  const db = getDb();
  const current = getPollState();
  db.exec("BEGIN IMMEDIATE;");
  try {
    db.prepare("UPDATE poll_options SET votes = 0").run();
    db.prepare(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'poll_meta', ?, ?)
       ON CONFLICT(locale, section)
       DO UPDATE SET payload_json = excluded.payload_json, updated_at = excluded.updated_at`,
    ).run(
      JSON.stringify({
        question: current.question,
        questionTe: current.questionTe,
        active: current.active,
        version: Date.now(),
      }),
      new Date().toISOString(),
    );
    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
  return getPollState();
}

export function clearAdminPoll(): PollConfigState {
  const db = getDb();
  db.exec("BEGIN IMMEDIATE;");
  try {
    db.exec("DELETE FROM poll_options;");
    db.prepare(
      "DELETE FROM site_content WHERE locale = 'global' AND section = 'poll_meta'",
    ).run();
    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
  return getPollState();
}

export function incrementPollVote(optionId: string): PollOption[] | null {
  const state = getPollState();
  if (!state.active) return null;
  const db = getDb();
  const res = db
    .prepare("UPDATE poll_options SET votes = votes + 1 WHERE id = ?")
    .run(optionId);
  if (res.changes === 0) return null;
  return listPollOptions();
}

export function getVisitorCount(): number {
  const row = getDb()
    .prepare("SELECT value FROM site_metrics WHERE key = 'visitor_count'")
    .get() as { value: number } | undefined;
  return Number(row?.value ?? 1);
}

export function incrementVisitorCount(): number {
  const db = getDb();
  db.prepare(
    "UPDATE site_metrics SET value = value + 1 WHERE key = 'visitor_count'",
  ).run();
  return getVisitorCount();
}

export function getDatabaseHealthStats() {
  const db = getDb();
  const memberCount = (
    db.prepare("SELECT COUNT(*) AS c FROM members").get() as { c: number }
  ).c;
  const donationCount = (
    db.prepare("SELECT COUNT(*) AS c FROM donations").get() as { c: number }
  ).c;
  const complaintCount = (
    db.prepare("SELECT COUNT(*) AS c FROM complaints").get() as { c: number }
  ).c;
  const galleryCount = (
    db.prepare("SELECT COUNT(*) AS c FROM gallery_items").get() as { c: number }
  ).c;

  return {
    members: Number(memberCount),
    donations: Number(donationCount),
    complaints: Number(complaintCount),
    gallery: Number(galleryCount),
    visitors: getVisitorCount(),
  };
}
