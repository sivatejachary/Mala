import type { PoolClient } from "pg";
import { INITIAL_POLL } from "@/lib/malamahanadu-data";
import { getDb, withTransaction } from "@/lib/server/db";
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
  amount: string | number;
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

export interface UploadedFileRecord {
  filename: string;
  mimeType: string;
  sizeBytes: number;
  content: Buffer;
  createdAt: string;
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
 * Atomically allocates a monotonic sequence number inside a PostgreSQL transaction
 * using an advisory lock + existing numeric suffixes so deletes never cause ID collisions.
 */
async function allocateNextSequence(
  client: PoolClient,
  seqName: "members" | "donations" | "complaints",
  table: "members" | "donations" | "complaints",
  fallbackStart: number,
): Promise<number> {
  await client.query("SELECT pg_advisory_xact_lock(23772000)");

  const seqRes = await client.query<{ value: string }>(
    "SELECT value::text FROM sequences WHERE name = $1",
    [seqName],
  );
  const seqVal = Number(seqRes.rows[0]?.value ?? 0);

  const querySql =
    table === "members"
      ? "SELECT member_id AS code FROM members"
      : table === "donations"
        ? "SELECT reference_id AS code FROM donations"
        : "SELECT reference_id AS code FROM complaints";
  const rowsRes = await client.query<{ code: string }>(querySql);

  let maxExisting = fallbackStart - 1;
  for (const r of rowsRes.rows) {
    const m = /(\d+)$/.exec(r.code || "");
    if (m) {
      const num = Number.parseInt(m[1], 10);
      if (Number.isFinite(num) && num > maxExisting) {
        maxExisting = num;
      }
    }
  }

  const nextValue = Math.max(seqVal + 1, maxExisting + 1, fallbackStart);
  await client.query(
    `INSERT INTO sequences (name, value) VALUES ($1, $2)
     ON CONFLICT (name) DO UPDATE SET value = EXCLUDED.value`,
    [seqName, nextValue],
  );
  return nextValue;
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

export async function listMembers(): Promise<MemberRecord[]> {
  const db = await getDb();
  const res = await db.query<MemberRow>(
    "SELECT * FROM members ORDER BY created_at DESC",
  );
  return res.rows.map(mapMemberRow);
}

export async function findMemberByVerifyId(
  queryId: string,
): Promise<MemberRecord | null> {
  const clean = queryId.trim().toUpperCase();
  const normalized = clean
    .replace(/^MEM/, "MM-TS-STATE-")
    .replace(/^MMN/, "MM-TS-STATE-");

  const db = await getDb();
  const res = await db.query<MemberRow>(
    "SELECT * FROM members WHERE UPPER(member_id) = $1 OR UPPER(member_id) = $2 LIMIT 1",
    [clean, normalized],
  );
  const row = res.rows[0];
  return row ? mapMemberRow(row) : null;
}

export async function findActiveMemberByAadhaar(
  aadhaar: string,
): Promise<MemberRecord | null> {
  const clean = aadhaar.trim();
  const db = await getDb();
  const res = await db.query<MemberRow>(
    "SELECT * FROM members WHERE aadhaar_number = $1 AND status IN ('pending', 'approved') LIMIT 1",
    [clean],
  );
  const row = res.rows[0];
  return row ? mapMemberRow(row) : null;
}

export class DuplicateAadhaarError extends Error {
  constructor() {
    super(
      "An active membership application is already registered with these Aadhaar details.",
    );
    this.name = "DuplicateAadhaarError";
  }
}

export async function createMember(
  input: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt">,
): Promise<MemberRecord> {
  return withTransaction(async (client) => {
    const seqNum = await allocateNextSequence(client, "members", "members", 1);
    const dupCheck = await client.query<{ id: string }>(
      "SELECT id FROM members WHERE aadhaar_number = $1 AND status IN ('pending', 'approved') LIMIT 1",
      [input.aadhaarNumber.trim()],
    );
    if ((dupCheck.rowCount ?? 0) > 0) {
      throw new DuplicateAadhaarError();
    }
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

    await client.query(
      `INSERT INTO members (
        id, member_id, full_name, father_husband_name, gender, date_of_birth,
        caste, blood_group, aadhaar_number, designation, phone_number,
        email_address, state, district, mandal, village, full_address,
        photo_data_url, status, created_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11,
        $12, $13, $14, $15, $16, $17,
        $18, $19, $20
      )`,
      [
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
      ],
    );

    return record;
  });
}

export async function setMemberStatus(
  id: string,
  status: MemberStatus,
): Promise<MemberRecord | null> {
  const db = await getDb();
  const res = await db.query<MemberRow>(
    "UPDATE members SET status = $1 WHERE id = $2 RETURNING *",
    [status, id],
  );
  return res.rows[0] ? mapMemberRow(res.rows[0]) : null;
}

export async function removeMember(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.query("DELETE FROM members WHERE id = $1", [id]);
  const removed = (res.rowCount ?? 0) > 0;
  if (removed) invalidatePublicBootstrapCache();
  return removed;
}

export async function listDonations(): Promise<DonationRecord[]> {
  const db = await getDb();
  const res = await db.query<DonationRow>(
    "SELECT * FROM donations ORDER BY created_at DESC",
  );
  return res.rows.map(mapDonationRow);
}

export async function createDonation(
  input: Omit<DonationRecord, "id" | "referenceId" | "status" | "createdAt">,
): Promise<DonationRecord> {
  return withTransaction(async (client) => {
    const nextSeq = await allocateNextSequence(
      client,
      "donations",
      "donations",
      101,
    );
    const record: DonationRecord = {
      ...input,
      id: `don-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      referenceId: `MM-DON-2026-${nextSeq}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    await client.query(
      `INSERT INTO donations (
        id, reference_id, full_name, email_address, phone_number,
        payment_method, amount, notes, status, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [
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
      ],
    );

    return record;
  });
}

export async function setDonationStatus(
  id: string,
  status: DonationStatus,
): Promise<DonationRecord | null> {
  const db = await getDb();
  const res = await db.query<DonationRow>(
    "UPDATE donations SET status = $1 WHERE id = $2 RETURNING *",
    [status, id],
  );
  return res.rows[0] ? mapDonationRow(res.rows[0]) : null;
}

export async function removeDonation(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.query("DELETE FROM donations WHERE id = $1", [id]);
  const removed = (res.rowCount ?? 0) > 0;
  if (removed) invalidatePublicBootstrapCache();
  return removed;
}

export async function listComplaints(): Promise<ComplaintRecord[]> {
  const db = await getDb();
  const res = await db.query<ComplaintRow>(
    "SELECT * FROM complaints ORDER BY created_at DESC",
  );
  return res.rows.map(mapComplaintRow);
}

export async function createComplaint(
  input: Omit<ComplaintRecord, "id" | "referenceId" | "status" | "createdAt">,
): Promise<ComplaintRecord> {
  return withTransaction(async (client) => {
    const nextSeq = await allocateNextSequence(
      client,
      "complaints",
      "complaints",
      401,
    );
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

    await client.query(
      `INSERT INTO complaints (
        id, reference_id, full_name, email_address, phone_number, address,
        complaint_type, subject, detailed_description, attachment_name, attachment_data_url,
        status, assigned_unit, action_note, updated_at, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,
      [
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
      ],
    );

    return record;
  });
}

export async function setComplaintStatus(
  id: string,
  status: ComplaintStatus,
  assignedUnit?: string,
  actionNote?: string,
): Promise<ComplaintRecord | null> {
  return withTransaction(async (client) => {
    const existingRes = await client.query<ComplaintRow>(
      "SELECT * FROM complaints WHERE id = $1 FOR UPDATE",
      [id],
    );
    const existing = existingRes.rows[0];
    if (!existing) return null;

    const now = new Date().toISOString();
    const nextUnit =
      assignedUnit?.trim() || existing.assigned_unit || "24/7 Monitoring & Support Cell";
    const defaultStageNote =
      status === "pending"
        ? "Application recorded and queued for verification."
        : status === "in_progress"
          ? "Assigned reviewer is verifying supporting documents and coordinating next steps."
          : status === "resolved"
            ? "Necessary support or institutional follow-up action has been completed."
            : "Case closed after verification and resolution.";

    const existingIsAuto =
      !existing.action_note || AUTO_STAGE_NOTES.has(existing.action_note.trim());
    const nextNote =
      actionNote !== undefined && actionNote.trim().length > 0
        ? actionNote.trim()
        : existingIsAuto
          ? defaultStageNote
          : existing.action_note || defaultStageNote;

    const updatedRes = await client.query<ComplaintRow>(
      `UPDATE complaints
       SET status = $1, assigned_unit = $2, action_note = $3, updated_at = $4
       WHERE id = $5
       RETURNING *`,
      [status, nextUnit, nextNote, now, id],
    );

    return updatedRes.rows[0] ? mapComplaintRow(updatedRes.rows[0]) : null;
  });
}

export async function trackComplaintStatus(
  referenceId: string,
  phoneNumber: string,
): Promise<ApplicationTrackingResult | null> {
  const cleanRef = referenceId.trim().toUpperCase();
  const cleanPhone = phoneNumber.trim();
  if (!cleanRef || !/^\d{10}$/.test(cleanPhone)) return null;

  const db = await getDb();
  const res = await db.query<{
    reference_id: string;
    complaint_type: ComplaintRecord["complaintType"];
    status: ComplaintStatus;
    assigned_unit?: string;
    action_note?: string;
    updated_at?: string;
    created_at: string;
  }>(
    `SELECT reference_id, complaint_type, status, assigned_unit, action_note, updated_at, created_at
     FROM complaints
     WHERE UPPER(reference_id) = $1 AND phone_number = $2
     LIMIT 1`,
    [cleanRef, cleanPhone],
  );
  const row = res.rows[0];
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
    in_progress:
      "Assigned reviewer is verifying supporting documents and coordinating next steps.",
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

export async function removeComplaint(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.query("DELETE FROM complaints WHERE id = $1", [id]);
  const removed = (res.rowCount ?? 0) > 0;
  if (removed) invalidatePublicBootstrapCache();
  return removed;
}

export interface PublicBootstrapSnapshot {
  items: GalleryMediaItem[];
  overrides: CmsOverridesState;
  poll: PollConfigState;
  visitors: number;
}

const PUBLIC_BOOTSTRAP_TTL_MS = 60_000;

declare global {
  var __mmPublicBootstrapCache:
    | {
        data: PublicBootstrapSnapshot;
        expiresAt: number;
      }
    | undefined;
}

export function invalidatePublicBootstrapCache(): void {
  globalThis.__mmPublicBootstrapCache = undefined;
}

export async function getPublicBootstrapSnapshot(
  trackVisit: boolean,
): Promise<PublicBootstrapSnapshot> {
  const now = Date.now();
  const cached = globalThis.__mmPublicBootstrapCache;
  if (cached && cached.expiresAt > now) {
    if (!trackVisit) {
      return cached.data;
    }
    const nextVisitors = await incrementVisitorCount();
    const updated = { ...cached.data, visitors: nextVisitors };
    globalThis.__mmPublicBootstrapCache = {
      data: updated,
      expiresAt: cached.expiresAt,
    };
    return updated;
  }

  const [items, overrides, poll, visitors] = await Promise.all([
    listGalleryItems(),
    getCmsOverrides(),
    getPollState(),
    trackVisit ? incrementVisitorCount() : getVisitorCount(),
  ]);

  const snapshot: PublicBootstrapSnapshot = {
    items,
    overrides,
    poll,
    visitors,
  };
  globalThis.__mmPublicBootstrapCache = {
    data: snapshot,
    expiresAt: now + PUBLIC_BOOTSTRAP_TTL_MS,
  };
  return snapshot;
}

export async function listGalleryItems(): Promise<GalleryMediaItem[]> {
  const db = await getDb();
  const res = await db.query<GalleryRow>(
    "SELECT * FROM gallery_items ORDER BY created_at DESC",
  );
  return res.rows.map(mapGalleryRow);
}

export async function createGalleryItem(
  item: Omit<GalleryMediaItem, "id">,
): Promise<GalleryMediaItem> {
  const db = await getDb();
  const now = new Date().toISOString();
  const record: GalleryMediaItem & { updatedAt: string } = {
    ...item,
    region: item.region || "central",
    id: `gal-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    updatedAt: now,
  };
  await db.query(
    `INSERT INTO gallery_items (
      id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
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
    ],
  );
  invalidatePublicBootstrapCache();
  return record;
}

export async function updateGalleryItem(
  id: string,
  item: Omit<GalleryMediaItem, "id">,
): Promise<GalleryMediaItem | null> {
  const db = await getDb();
  const now = new Date().toISOString();
  const res = await db.query<GalleryRow>(
    `UPDATE gallery_items
     SET title = $1, category = $2, type = $3, src = $4, thumbnail = $5,
         date = $6, description = $7, region = $8, updated_at = $9
     WHERE id = $10
     RETURNING *`,
    [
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
    ],
  );
  const result = res.rows[0] ? mapGalleryRow(res.rows[0]) : null;
  if (result) invalidatePublicBootstrapCache();
  return result;
}

export async function removeGalleryItem(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.query("DELETE FROM gallery_items WHERE id = $1", [id]);
  const removed = (res.rowCount ?? 0) > 0;
  if (removed) invalidatePublicBootstrapCache();
  return removed;
}

export async function getCmsOverrides(): Promise<CmsOverridesState> {
  const db = await getDb();
  const res = await db.query<{
    locale: PortalLocale;
    section: CmsSectionKey;
    payload_json: string;
  }>("SELECT locale, section, payload_json FROM site_content");

  const state: CmsOverridesState = { te: {}, en: {} };
  for (const row of res.rows) {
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

export async function upsertCmsSection(
  locale: PortalLocale,
  section: CmsSectionKey,
  data: unknown,
): Promise<CmsOverridesState> {
  const db = await getDb();
  await db.query(
    `INSERT INTO site_content (locale, section, payload_json, updated_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (locale, section)
     DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
    [locale, section, JSON.stringify(data), new Date().toISOString()],
  );
  const overrides = await getCmsOverrides();
  invalidatePublicBootstrapCache();
  return overrides;
}

export async function resetCmsSection(
  locale: PortalLocale,
  section: CmsSectionKey,
): Promise<CmsOverridesState> {
  const db = await getDb();
  await db.query("DELETE FROM site_content WHERE locale = $1 AND section = $2", [
    locale,
    section,
  ]);
  const overrides = await getCmsOverrides();
  invalidatePublicBootstrapCache();
  return overrides;
}

async function listPollOptionsWithClient(client: PoolClient): Promise<PollOption[]> {
  const res = await client.query<{
    id: string;
    label: string;
    label_en: string;
    votes: number;
  }>(
    "SELECT id, label, label_en, votes FROM poll_options ORDER BY sort_order ASC",
  );
  return res.rows.map((r) => ({
    id: r.id,
    label: r.label,
    ...(r.label_en ? { labelEn: r.label_en } : {}),
    votes: Number(r.votes),
  }));
}

export async function listPollOptions(): Promise<PollOption[]> {
  const db = await getDb();
  const res = await db.query<{
    id: string;
    label: string;
    label_en: string;
    votes: number;
  }>(
    "SELECT id, label, label_en, votes FROM poll_options ORDER BY sort_order ASC",
  );
  return res.rows.map((r) => ({
    id: r.id,
    label: r.label,
    ...(r.label_en ? { labelEn: r.label_en } : {}),
    votes: Number(r.votes),
  }));
}

export async function getPollState(): Promise<PollConfigState> {
  const db = await getDb();
  const [options, metaRes] = await Promise.all([
    listPollOptions(),
    db.query<{ payload_json: string }>(
      "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'poll_meta'",
    ),
  ]);
  const row = metaRes.rows[0];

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

export async function saveAdminPoll(input: {
  question: string;
  questionTe: string;
  active: boolean;
  options: { id?: string; label: string; labelEn?: string }[];
  resetVotes?: boolean;
}): Promise<PollConfigState> {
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

  const currentMeta = await getPollState();
  const nextVersion = input.resetVotes ? Date.now() : currentMeta.version ?? 1;
  const existingVotes = new Map(currentMeta.options.map((o) => [o.id, o.votes]));

  await withTransaction(async (client) => {
    await client.query(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'poll_meta', $1, $2)
       ON CONFLICT (locale, section)
       DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
      [
        JSON.stringify({
          question: input.question.trim(),
          questionTe: input.questionTe.trim(),
          active: Boolean(input.active),
          version: nextVersion,
        }),
        new Date().toISOString(),
      ],
    );

    await client.query("DELETE FROM poll_options");
    for (let idx = 0; idx < cleanOptions.length; idx += 1) {
      const opt = cleanOptions[idx];
      const votes = input.resetVotes ? 0 : (existingVotes.get(opt.id) ?? 0);
      await client.query(
        "INSERT INTO poll_options (id, label, label_en, votes, sort_order) VALUES ($1, $2, $3, $4, $5)",
        [opt.id, opt.label, opt.labelEn, votes, idx],
      );
    }
  });

  const nextPoll = await getPollState();
  invalidatePublicBootstrapCache();
  return nextPoll;
}

export async function resetPollVotes(): Promise<PollConfigState> {
  const current = await getPollState();
  await withTransaction(async (client) => {
    await client.query("UPDATE poll_options SET votes = 0");
    await client.query(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'poll_meta', $1, $2)
       ON CONFLICT (locale, section)
       DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
      [
        JSON.stringify({
          question: current.question,
          questionTe: current.questionTe,
          active: current.active,
          version: Date.now(),
        }),
        new Date().toISOString(),
      ],
    );
  });
  const nextPoll = await getPollState();
  invalidatePublicBootstrapCache();
  return nextPoll;
}

export async function clearAdminPoll(): Promise<PollConfigState> {
  await withTransaction(async (client) => {
    await client.query("DELETE FROM poll_options");
    await client.query(
      "DELETE FROM site_content WHERE locale = 'global' AND section = 'poll_meta'",
    );
  });
  const nextPoll = await getPollState();
  invalidatePublicBootstrapCache();
  return nextPoll;
}

export async function incrementPollVote(
  optionId: string,
): Promise<PollOption[] | null> {
  const state = await getPollState();
  if (!state.active) return null;
  const result = await withTransaction(async (client) => {
    const res = await client.query<{ id: string }>(
      "UPDATE poll_options SET votes = votes + 1 WHERE id = $1 RETURNING id",
      [optionId],
    );
    if ((res.rowCount ?? 0) === 0) return null;
    return listPollOptionsWithClient(client);
  });
  if (result) invalidatePublicBootstrapCache();
  return result;
}

export async function getVisitorCount(): Promise<number> {
  const db = await getDb();
  const res = await db.query<{ value: string }>(
    "SELECT value::text FROM site_metrics WHERE key = 'visitor_count'",
  );
  return Number(res.rows[0]?.value ?? 1);
}

export async function incrementVisitorCount(): Promise<number> {
  const db = await getDb();
  const res = await db.query<{ value: string }>(
    `INSERT INTO site_metrics (key, value) VALUES ('visitor_count', 1)
     ON CONFLICT (key) DO UPDATE SET value = site_metrics.value + 1
     RETURNING value::text`,
  );
  return Number(res.rows[0]?.value ?? 1);
}

export async function saveUploadedFile(input: {
  filename: string;
  mimeType: string;
  sizeBytes: number;
  content: Buffer;
}): Promise<void> {
  const db = await getDb();
  await db.query(
    `INSERT INTO uploaded_files (filename, mime_type, size_bytes, content, created_at)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (filename) DO UPDATE SET
       mime_type = EXCLUDED.mime_type,
       size_bytes = EXCLUDED.size_bytes,
       content = EXCLUDED.content`,
    [
      input.filename,
      input.mimeType,
      input.sizeBytes,
      input.content,
      new Date().toISOString(),
    ],
  );
}

export async function getUploadedFile(
  filename: string,
): Promise<UploadedFileRecord | null> {
  const db = await getDb();
  const res = await db.query<{
    filename: string;
    mime_type: string;
    size_bytes: number;
    content: Buffer;
    created_at: string;
  }>(
    "SELECT filename, mime_type, size_bytes, content, created_at FROM uploaded_files WHERE filename = $1 LIMIT 1",
    [filename],
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    filename: row.filename,
    mimeType: row.mime_type,
    sizeBytes: Number(row.size_bytes),
    content: Buffer.isBuffer(row.content) ? row.content : Buffer.from(row.content),
    createdAt: row.created_at,
  };
}

export async function getDatabaseHealthStats() {
  const db = await getDb();
  const [mRes, dRes, cRes, gRes, visitors] = await Promise.all([
    db.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM members"),
    db.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM donations"),
    db.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM complaints"),
    db.query<{ c: string }>("SELECT COUNT(*)::text AS c FROM gallery_items"),
    getVisitorCount(),
  ]);

  return {
    members: Number(mRes.rows[0]?.c ?? 0),
    donations: Number(dRes.rows[0]?.c ?? 0),
    complaints: Number(cRes.rows[0]?.c ?? 0),
    gallery: Number(gRes.rows[0]?.c ?? 0),
    visitors,
  };
}
