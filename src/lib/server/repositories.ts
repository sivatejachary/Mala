import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import { getDb } from "@/lib/server/db";
import type {
  ComplaintRecord,
  ComplaintStatus,
  DonationRecord,
  DonationStatus,
  GalleryMediaItem,
  MemberRecord,
  MemberStatus,
  PollOption,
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
  status: ComplaintStatus;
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
}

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
    status: r.status,
    createdAt: r.created_at,
  };
}

function mapGalleryRow(r: GalleryRow): GalleryMediaItem {
  return {
    id: r.id,
    title: r.title,
    category: r.category,
    type: r.type,
    src: r.src,
    thumbnail: r.thumbnail,
    date: r.date,
    description: r.description,
  };
}

function nextSequenceNumber(table: string, fallbackOffset: number): number {
  const row = getDb()
    .prepare(`SELECT COUNT(*) AS count FROM ${table}`)
    .get() as { count: number } | undefined;
  return Number(row?.count ?? 0) + fallbackOffset;
}

export function maskAadhaar(aadhaar: string): string {
  const tail = aadhaar.slice(-4);
  return `********${tail}`;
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

export function createMember(
  input: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt">,
): MemberRecord {
  const db = getDb();
  const nextSeq = String(nextSequenceNumber("members", 1)).padStart(4, "0");
  const suffix = Math.floor(100 + Math.random() * 900);
  const stateCode =
    input.state === "ఆంధ్రప్రదేశ్" || input.state === "Andhra Pradesh"
      ? "AP"
      : "TS";
  const record: MemberRecord = {
    ...input,
    photoDataUrl: input.photoDataUrl || SITE_ASSETS.chennaiah,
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
  const nextSeq = nextSequenceNumber("donations", 101);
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
  const nextSeq = nextSequenceNumber("complaints", 401);
  const record: ComplaintRecord = {
    ...input,
    id: `cmp-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    referenceId: `MM-CMP-2026-${nextSeq}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  db.prepare(`
    INSERT INTO complaints (
      id, reference_id, full_name, email_address, phone_number, address,
      complaint_type, subject, detailed_description, attachment_name,
      status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
    record.status,
    record.createdAt,
  );

  return record;
}

export function setComplaintStatus(
  id: string,
  status: ComplaintStatus,
): ComplaintRecord | null {
  const db = getDb();
  const res = db
    .prepare("UPDATE complaints SET status = ? WHERE id = ?")
    .run(status, id);
  if (res.changes === 0) return null;
  const row = db
    .prepare("SELECT * FROM complaints WHERE id = ?")
    .get(id) as ComplaintRow | undefined;
  return row ? mapComplaintRow(row) : null;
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
  const record: GalleryMediaItem = {
    ...item,
    id: `gal-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
  };
  db.prepare(`
    INSERT INTO gallery_items (
      id, title, category, type, src, thumbnail, date, description, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.title,
    record.category,
    record.type,
    record.src,
    record.thumbnail,
    record.date,
    record.description,
    new Date().toISOString(),
  );
  return record;
}

export function removeGalleryItem(id: string): boolean {
  const res = getDb().prepare("DELETE FROM gallery_items WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function listPollOptions(): PollOption[] {
  const rows = getDb()
    .prepare("SELECT id, label, votes FROM poll_options ORDER BY sort_order ASC")
    .all() as unknown as PollOption[];
  return rows.map((r) => ({
    id: r.id,
    label: r.label,
    votes: Number(r.votes),
  }));
}

export function incrementPollVote(optionId: string): PollOption[] | null {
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
  return Number(row?.value ?? 78);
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
