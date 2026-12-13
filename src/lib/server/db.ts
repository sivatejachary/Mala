import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  INITIAL_GALLERY_ITEMS,
  INITIAL_POLL,
  SEED_COMPLAINTS,
  SEED_DONATIONS,
  SEED_MEMBERS,
} from "@/lib/malamahanadu-data";

declare global {
  var __mmSqliteDb: DatabaseSync | undefined;
  var __mmSqliteInitialized: boolean | undefined;
}

export function getDatabasePath(): string {
  if (process.env.MALAMAHANADU_DB_PATH) {
    return process.env.MALAMAHANADU_DB_PATH;
  }
  if (process.env.VERCEL || process.env.NOW_REGION) {
    return path.join(os.tmpdir(), "malamahanadu-data", "malamahanadu.sqlite");
  }
  return path.join(process.cwd(), "data", "malamahanadu.sqlite");
}

export function getUploadsDir(): string {
  return path.join(path.dirname(getDatabasePath()), "uploads");
}

function ensureSchema(db: DatabaseSync): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      member_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      father_husband_name TEXT NOT NULL,
      gender TEXT NOT NULL,
      date_of_birth TEXT NOT NULL,
      caste TEXT NOT NULL,
      blood_group TEXT NOT NULL,
      aadhaar_number TEXT NOT NULL,
      designation TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      state TEXT NOT NULL,
      district TEXT NOT NULL,
      mandal TEXT NOT NULL,
      village TEXT NOT NULL DEFAULT '',
      full_address TEXT NOT NULL DEFAULT '',
      photo_data_url TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_members_member_id ON members(member_id);
    CREATE INDEX IF NOT EXISTS idx_members_status ON members(status);

    CREATE TABLE IF NOT EXISTS donations (
      id TEXT PRIMARY KEY,
      reference_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      phone_number TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      amount INTEGER NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS complaints (
      id TEXT PRIMARY KEY,
      reference_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email_address TEXT NOT NULL DEFAULT '',
      phone_number TEXT NOT NULL,
      address TEXT NOT NULL DEFAULT '',
      complaint_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      detailed_description TEXT NOT NULL,
      attachment_name TEXT,
      attachment_data_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      assigned_unit TEXT NOT NULL DEFAULT '24/7 Monitoring & Support Cell',
      action_note TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      type TEXT NOT NULL,
      src TEXT NOT NULL,
      thumbnail TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT NOT NULL,
      region TEXT NOT NULL DEFAULT 'central',
      updated_at TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS poll_options (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      label_en TEXT NOT NULL DEFAULT '',
      votes INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_metrics (
      key TEXT PRIMARY KEY,
      value INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sequences (
      name TEXT PRIMARY KEY,
      value INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_content (
      locale TEXT NOT NULL,
      section TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (locale, section)
    );

    CREATE TABLE IF NOT EXISTS revoked_tokens (
      jti TEXT PRIMARY KEY,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS security_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      severity TEXT NOT NULL,
      route TEXT NOT NULL,
      ip_hash TEXT NOT NULL,
      detail TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rate_limits (
      bucket_key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at INTEGER NOT NULL,
      blocked_until INTEGER NOT NULL DEFAULT 0
    );
  `);

  const complaintCols = db
    .prepare("PRAGMA table_info(complaints)")
    .all() as unknown as { name: string }[];
  const colNames = new Set(complaintCols.map((c) => c.name));
  if (!colNames.has("assigned_unit")) {
    db.exec(
      "ALTER TABLE complaints ADD COLUMN assigned_unit TEXT NOT NULL DEFAULT '24/7 Monitoring & Support Cell';",
    );
  }
  if (!colNames.has("action_note")) {
    db.exec("ALTER TABLE complaints ADD COLUMN action_note TEXT NOT NULL DEFAULT '';");
  }
  if (!colNames.has("updated_at")) {
    db.exec("ALTER TABLE complaints ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';");
  }
  if (!colNames.has("attachment_data_url")) {
    db.exec("ALTER TABLE complaints ADD COLUMN attachment_data_url TEXT NOT NULL DEFAULT '';");
  }

  const galleryCols = db
    .prepare("PRAGMA table_info(gallery_items)")
    .all() as unknown as { name: string }[];
  const galleryColNames = new Set(galleryCols.map((c) => c.name));
  if (!galleryColNames.has("region")) {
    db.exec("ALTER TABLE gallery_items ADD COLUMN region TEXT NOT NULL DEFAULT 'central';");
  }
  if (!galleryColNames.has("updated_at")) {
    db.exec("ALTER TABLE gallery_items ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';");
  }

  const pollCols = db
    .prepare("PRAGMA table_info(poll_options)")
    .all() as unknown as { name: string }[];
  const pollColNames = new Set(pollCols.map((c) => c.name));
  if (!pollColNames.has("label_en")) {
    db.exec("ALTER TABLE poll_options ADD COLUMN label_en TEXT NOT NULL DEFAULT '';");
  }
}

function getRowCount(db: DatabaseSync, table: string): number {
  const row = db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get() as
    | { count: number }
    | undefined;
  return Number(row?.count ?? 0);
}

function seedDatabase(db: DatabaseSync): void {
  db.exec("BEGIN IMMEDIATE;");
  try {
    if (getRowCount(db, "members") === 0) {
      const insertMember = db.prepare(`
        INSERT OR IGNORE INTO members (
          id, member_id, full_name, father_husband_name, gender, date_of_birth,
          caste, blood_group, aadhaar_number, designation, phone_number,
          email_address, state, district, mandal, village, full_address,
          photo_data_url, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const m of SEED_MEMBERS) {
        insertMember.run(
          m.id,
          m.memberId,
          m.fullName,
          m.fatherHusbandName,
          m.gender,
          m.dateOfBirth,
          m.caste,
          m.bloodGroup,
          m.aadhaarNumber,
          m.designation,
          m.phoneNumber,
          m.emailAddress,
          m.state,
          m.district,
          m.mandal,
          m.village,
          m.fullAddress,
          m.photoDataUrl,
          m.status,
          m.createdAt,
        );
      }
    }

    if (getRowCount(db, "donations") === 0) {
      const insertDonation = db.prepare(`
        INSERT OR IGNORE INTO donations (
          id, reference_id, full_name, email_address, phone_number,
          payment_method, amount, notes, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const d of SEED_DONATIONS) {
        insertDonation.run(
          d.id,
          d.referenceId,
          d.fullName,
          d.emailAddress,
          d.phoneNumber,
          d.paymentMethod,
          d.amount,
          d.notes,
          d.status,
          d.createdAt,
        );
      }
    }

    if (getRowCount(db, "complaints") === 0) {
      const insertComplaint = db.prepare(`
        INSERT OR IGNORE INTO complaints (
          id, reference_id, full_name, email_address, phone_number, address,
          complaint_type, subject, detailed_description, attachment_name,
          status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const c of SEED_COMPLAINTS) {
        insertComplaint.run(
          c.id,
          c.referenceId,
          c.fullName,
          c.emailAddress,
          c.phoneNumber,
          c.address,
          c.complaintType,
          c.subject,
          c.detailedDescription,
          c.attachmentName ?? null,
          c.status,
          c.createdAt,
        );
      }
    }

    const insertGallery = db.prepare(`
      INSERT OR IGNORE INTO gallery_items (
        id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const hasDummyCleanup = db
      .prepare(`SELECT value FROM site_metrics WHERE key = 'dummy_cleanup_v1'`)
      .get() as { value?: number } | undefined;

    if (!hasDummyCleanup) {
      db.exec(`
        DELETE FROM members WHERE id LIKE 'seed-%';
        DELETE FROM donations WHERE id LIKE 'seed-%';
        DELETE FROM complaints WHERE id LIKE 'seed-%';
        DELETE FROM gallery_items WHERE id LIKE 'gal-%';
        DELETE FROM poll_options;
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('visitor_count', 1);
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('dummy_cleanup_v1', 1);
      `);
    }

    const hasRealGallery = db
      .prepare(`SELECT value FROM site_metrics WHERE key = 'real_media_gallery_v1'`)
      .get() as { value?: number } | undefined;

    if (!hasRealGallery && INITIAL_GALLERY_ITEMS.length > 0) {
      db.exec("DELETE FROM gallery_items WHERE id LIKE 'gal-%';");
      INITIAL_GALLERY_ITEMS.forEach((item, idx) => {
        const createdAt = new Date(
          Date.UTC(2026, 11, Math.max(1, 20 - idx)),
        ).toISOString();
        insertGallery.run(
          item.id,
          item.title,
          item.category,
          item.type,
          item.src,
          item.thumbnail,
          item.date,
          item.description,
          item.region ?? "central",
          "",
          createdAt,
        );
      });
      db.exec(`
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('real_media_gallery_v1', 1);
      `);
    }

    const hasMahaDharnaCampaign = db
      .prepare(`SELECT value FROM site_metrics WHERE key = 'maha_dharna_campaign_v2'`)
      .get() as { value?: number } | undefined;

    if (!hasMahaDharnaCampaign) {
      const campaignGallery = INITIAL_GALLERY_ITEMS.filter(
        (item) =>
          item.id.includes("maha-dharna") ||
          item.id.includes("roster"),
      );
      campaignGallery.forEach((item, idx) => {
        const createdAt = new Date(
          Date.UTC(2026, 11, 27, 12, Math.max(0, 30 - idx)),
        ).toISOString();
        db.prepare(`
          INSERT OR REPLACE INTO gallery_items (
            id, title, category, type, src, thumbnail, date, description, region, updated_at, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          item.id,
          item.title,
          item.category,
          item.type,
          item.src,
          item.thumbnail,
          item.date,
          item.description,
          item.region ?? "central",
          "",
          createdAt,
        );
      });
      db.exec(`
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('maha_dharna_campaign_v2', 1);
      `);
    }

    const hasGalleryRegionSync = db
      .prepare(`SELECT value FROM site_metrics WHERE key = 'gallery_region_sync_v1'`)
      .get() as { value?: number } | undefined;

    if (!hasGalleryRegionSync) {
      const updateRegion = db.prepare(
        "UPDATE gallery_items SET region = ? WHERE id = ? AND updated_at = ''",
      );
      for (const item of INITIAL_GALLERY_ITEMS) {
        updateRegion.run(item.region ?? "central", item.id);
      }
      db.exec(`
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('gallery_region_sync_v1', 1);
      `);
    }

    const hasDec27Poll = db
      .prepare(`SELECT value FROM site_metrics WHERE key = 'dec27_maha_dharna_poll_v1'`)
      .get() as { value?: number } | undefined;

    if (!hasDec27Poll && INITIAL_POLL.options.length > 0) {
      if (getRowCount(db, "poll_options") === 0) {
        const insertPoll = db.prepare(`
          INSERT OR IGNORE INTO poll_options (id, label, label_en, votes, sort_order)
          VALUES (?, ?, ?, ?, ?)
        `);
        INITIAL_POLL.options.forEach((opt, idx) => {
          insertPoll.run(opt.id, opt.label, opt.labelEn ?? "", opt.votes, idx);
        });
        db.prepare(`
          INSERT OR REPLACE INTO site_content (locale, section, payload_json, updated_at)
          VALUES ('global', 'poll_meta', ?, ?)
        `).run(
          JSON.stringify({
            question: INITIAL_POLL.question,
            questionTe: INITIAL_POLL.questionTe,
            active: true,
            version: 1,
          }),
          new Date().toISOString(),
        );
      }
      db.exec(`
        INSERT OR REPLACE INTO site_metrics (key, value) VALUES ('dec27_maha_dharna_poll_v1', 1);
      `);
    }

    db.prepare(`
      INSERT OR IGNORE INTO site_metrics (key, value) VALUES ('visitor_count', 1)
    `).run();

    db.exec("COMMIT;");
  } catch (err) {
    db.exec("ROLLBACK;");
    throw err;
  }
}

/**
 * Returns the shared SQLite DatabaseSync instance for the Node.js backend,
 * ensuring schema creation and idempotent seed initialization run once.
 */
export function getDb(): DatabaseSync {
  if (!globalThis.__mmSqliteDb) {
    let dbPath = getDatabasePath();
    try {
      fs.mkdirSync(path.dirname(/*turbopackIgnore: true*/ dbPath), {
        recursive: true,
        mode: 0o700,
      });
    } catch {
      dbPath = path.join(os.tmpdir(), "malamahanadu-data", "malamahanadu.sqlite");
      fs.mkdirSync(path.dirname(dbPath), { recursive: true, mode: 0o700 });
    }
    globalThis.__mmSqliteDb = new DatabaseSync(dbPath);
    try {
      fs.chmodSync(/*turbopackIgnore: true*/ dbPath, 0o600);
    } catch {
      // Ignore chmod restrictions on platforms/filesystems without POSIX modes
    }
  }

  if (!globalThis.__mmSqliteInitialized) {
    ensureSchema(globalThis.__mmSqliteDb);
    seedDatabase(globalThis.__mmSqliteDb);
    globalThis.__mmSqliteInitialized = true;
  }

  return globalThis.__mmSqliteDb;
}
