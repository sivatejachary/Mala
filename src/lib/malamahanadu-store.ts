"use client";

import { useMemo, useSyncExternalStore } from "react";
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
import { getPortalContent } from "@/lib/malamahanadu-i18n";
import {
  INITIAL_GALLERY_ITEMS,
  INITIAL_POLL,
  SEED_COMPLAINTS,
  SEED_DONATIONS,
  SEED_MEMBERS,
} from "@/lib/malamahanadu-data";

const KEYS = {
  members: "mm_portal_members_v3",
  donations: "mm_portal_donations_v3",
  complaints: "mm_portal_complaints_v3",
  gallery: "mm_portal_gallery_v4",
  poll: "mm_portal_poll_v3",
  pollConfig: "mm_portal_poll_cfg_v1",
  pollVoted: "mm_portal_poll_voted_v3",
  visitorCount: "mm_portal_visitors_v3",
  cmsOverrides: "mm_portal_cms_v1",
  membershipDraft: "membership_form_te",
  locale: "mm_portal_lang_v1",
  region: "mm_portal_region_v1",
} as const;

const LEGACY_TOKEN_KEY = "adminToken";
const STORE_EVENT = "mm-portal-store-change";

const snapshotCache = new Map<string, { raw: string | null; value: unknown }>();
let publicBootstrapped = false;
let adminSessionAuthenticated = false;
let adminMfaConfigured = false;

function emitStoreChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORE_EVENT));
  }
}

function subscribeStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getCachedRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.value as T;
    }
    if (!raw) {
      snapshotCache.set(key, { raw: null, value: fallback });
      return fallback;
    }
    const parsed = JSON.parse(raw) as T;
    snapshotCache.set(key, { raw, value: parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, value });
    emitStoreChange();
  } catch {
    // Ignore storage quota errors
  }
}

function invalidateClientBootstrapFreshness(): void {
  publicBootstrapped = false;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(BOOTSTRAP_FRESH_KEY);
    } catch {
      // Ignore storage error
    }
  }
}

function subscribeNoop(): () => void {
  return () => {};
}

async function apiRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function useLocale(): PortalLocale {
  return useSyncExternalStore(
    subscribeStore,
    () => {
      const val = getCachedRead<PortalLocale>(KEYS.locale, "te");
      return val === "en" ? "en" : "te";
    },
    () => "te",
  );
}

export function getLocale(): PortalLocale {
  const val = getCachedRead<PortalLocale>(KEYS.locale, "te");
  return val === "en" ? "en" : "te";
}

export function setLocale(locale: PortalLocale): void {
  if (typeof window !== "undefined") {
    document.documentElement.lang = locale;
  }
  safeWrite(KEYS.locale, locale);
}

export function toggleLocale(): void {
  setLocale(getLocale() === "te" ? "en" : "te");
}

function normalizeRegion(val: unknown): PortalRegion {
  if (val === "telangana" || val === "andhra_pradesh") return val;
  return "central";
}

export function useRegion(): PortalRegion {
  return useSyncExternalStore(
    subscribeStore,
    () => normalizeRegion(getCachedRead<PortalRegion>(KEYS.region, "central")),
    () => "central",
  );
}

export function getRegion(): PortalRegion {
  return normalizeRegion(getCachedRead<PortalRegion>(KEYS.region, "central"));
}

export function setRegion(region: PortalRegion): void {
  safeWrite(KEYS.region, normalizeRegion(region));
}

export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export function useMembers(): MemberRecord[] {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<MemberRecord[]>(KEYS.members, SEED_MEMBERS),
    () => SEED_MEMBERS,
  );
}

export function useDonations(): DonationRecord[] {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<DonationRecord[]>(KEYS.donations, SEED_DONATIONS),
    () => SEED_DONATIONS,
  );
}

export function useComplaints(): ComplaintRecord[] {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<ComplaintRecord[]>(KEYS.complaints, SEED_COMPLAINTS),
    () => SEED_COMPLAINTS,
  );
}

export function useGalleryItems(): GalleryMediaItem[] {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<GalleryMediaItem[]>(KEYS.gallery, INITIAL_GALLERY_ITEMS),
    () => INITIAL_GALLERY_ITEMS,
  );
}

export function usePollOptions(): PollOption[] {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<PollOption[]>(KEYS.poll, INITIAL_POLL.options),
    () => INITIAL_POLL.options,
  );
}

const EMPTY_POLL_CONFIG: PollConfigState = {
  question: "",
  questionTe: "",
  active: false,
  options: [],
};

export function usePollConfig(): PollConfigState {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<PollConfigState>(KEYS.pollConfig, EMPTY_POLL_CONFIG),
    () => EMPTY_POLL_CONFIG,
  );
}

export function usePollVotedOption(): string | null {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<string | null>(KEYS.pollVoted, null),
    () => null,
  );
}

export function useVisitorCount(): number {
  return useSyncExternalStore(
    subscribeStore,
    () => {
      const val = getCachedRead<number>(KEYS.visitorCount, 1);
      return val < 1 ? 1 : val;
    },
    () => 1,
  );
}

const EMPTY_CMS_OVERRIDES: CmsOverridesState = { te: {}, en: {} };

export function useCmsOverrides(): CmsOverridesState {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<CmsOverridesState>(KEYS.cmsOverrides, EMPTY_CMS_OVERRIDES),
    () => EMPTY_CMS_OVERRIDES,
  );
}

export function usePortalContent() {
  const locale = useLocale();
  const overrides = useCmsOverrides();
  return useMemo(() => getPortalContent(locale, overrides), [locale, overrides]);
}

export function useAdminAuthenticated(): boolean {
  return useSyncExternalStore(
    subscribeStore,
    () => {
      if (typeof window === "undefined") return false;
      return adminSessionAuthenticated;
    },
    () => false,
  );
}

export function useAdminMfaEnabled(): boolean {
  return useSyncExternalStore(
    subscribeStore,
    () => {
      if (typeof window === "undefined") return false;
      return adminMfaConfigured;
    },
    () => false,
  );
}

let adminBootstrapped = false;
let publicBootstrapPromise: Promise<void> | null = null;
const BOOTSTRAP_FRESH_KEY = "mm_portal_boot_ts_v1";
const BOOTSTRAP_FRESH_MS = 30_000;

/** Syncs public gallery, poll, session status, CMS overrides & visitor count in ONE request. */
export async function bootstrapPublicStore(force = false): Promise<void> {
  if (typeof window === "undefined") return;
  if (publicBootstrapPromise) return publicBootstrapPromise;

  if (!force && publicBootstrapped) return;
  const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0] as
    | PerformanceNavigationTiming
    | undefined;
  const isReload = navEntry?.type === "reload";
  const lastSyncedRaw = window.sessionStorage.getItem(BOOTSTRAP_FRESH_KEY);
  const lastSyncedAt = lastSyncedRaw ? Number(lastSyncedRaw) : 0;
  if (
    !force &&
    !isReload &&
    lastSyncedAt > 0 &&
    Date.now() - lastSyncedAt < BOOTSTRAP_FRESH_MS &&
    window.localStorage.getItem(KEYS.gallery)
  ) {
    publicBootstrapped = true;
    return;
  }

  publicBootstrapped = true;

  const shouldRecordVisit = !window.sessionStorage.getItem("mm_visited_session");
  if (shouldRecordVisit) {
    window.sessionStorage.setItem("mm_visited_session", "1");
  }

  publicBootstrapPromise = (async () => {
    try {
      const data = await apiRequest<{
        items: GalleryMediaItem[];
        poll: PollConfigState;
        overrides: CmsOverridesState;
        visitors: number;
      }>("/api/public-bootstrap");

      window.sessionStorage.setItem(BOOTSTRAP_FRESH_KEY, String(Date.now()));
      safeWrite(KEYS.gallery, data.items);
      safeWrite(KEYS.poll, data.poll.options);
      safeWrite(KEYS.pollConfig, {
        version: data.poll.version ?? 1,
        question: data.poll.question || "",
        questionTe: data.poll.questionTe || "",
        active: Boolean(data.poll.active),
        options: data.poll.options ?? [],
      });
      safeWrite(KEYS.cmsOverrides, data.overrides);
      safeWrite(KEYS.visitorCount, Math.max(1, Number(data.visitors || 1)));
      window.localStorage.removeItem(LEGACY_TOKEN_KEY);

      if (shouldRecordVisit) {
        window.setTimeout(() => {
          void fetch("/api/stats/visit", {
            method: "POST",
            credentials: "same-origin",
            keepalive: true,
          })
            .then((r) => (r.ok ? (r.json() as Promise<{ visitors?: number }>) : null))
            .then((visitData) => {
              if (visitData && typeof visitData.visitors === "number" && visitData.visitors > 0) {
                safeWrite(KEYS.visitorCount, visitData.visitors);
              }
            })
            .catch(() => {});
        }, 1200);
      }
    } catch {
      publicBootstrapped = false;
    } finally {
      publicBootstrapPromise = null;
    }
  })();

  return publicBootstrapPromise;
}

function clearAdminStorageKeys(): void {
  if (typeof window === "undefined") return;
  adminSessionAuthenticated = false;
  adminBootstrapped = false;
  window.localStorage.removeItem(LEGACY_TOKEN_KEY);
  [KEYS.members, KEYS.donations, KEYS.complaints].forEach((k) => {
    window.localStorage.removeItem(k);
    snapshotCache.delete(k);
  });
  emitStoreChange();
}

/** Verifies admin session cookie with the backend and loads protected admin datasets. */
export async function bootstrapAdminStore(force = false): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (adminBootstrapped && !force && adminSessionAuthenticated) {
    return true;
  }
  try {
    const session = await apiRequest<{
      authenticated: boolean;
      mfaEnabled?: boolean;
    }>("/api/auth/session");
    adminMfaConfigured = Boolean(session.mfaEnabled);
    if (!session.authenticated) {
      clearAdminStorageKeys();
      return false;
    }

    const [membersRes, donationsRes, complaintsRes, galleryRes, contentRes, pollRes] =
      await Promise.all([
        apiRequest<{ members: MemberRecord[] }>("/api/members"),
        apiRequest<{ donations: DonationRecord[] }>("/api/donations"),
        apiRequest<{ complaints: ComplaintRecord[] }>("/api/complaints"),
        apiRequest<{ items: GalleryMediaItem[] }>("/api/gallery"),
        apiRequest<{ overrides: CmsOverridesState }>("/api/content"),
        apiRequest<PollConfigState & { votedOption: string | null }>("/api/poll"),
      ]);

    safeWrite(KEYS.members, membersRes.members);
    safeWrite(KEYS.donations, donationsRes.donations);
    safeWrite(KEYS.complaints, complaintsRes.complaints);
    safeWrite(KEYS.gallery, galleryRes.items);
    safeWrite(KEYS.cmsOverrides, contentRes.overrides);
    safeWrite(KEYS.poll, pollRes.options);
    safeWrite(KEYS.pollConfig, {
      version: pollRes.version ?? 1,
      question: pollRes.question || "",
      questionTe: pollRes.questionTe || "",
      active: Boolean(pollRes.active),
      options: pollRes.options ?? [],
    });
    adminSessionAuthenticated = true;
    adminBootstrapped = true;
    window.localStorage.removeItem(LEGACY_TOKEN_KEY);
    emitStoreChange();
    return true;
  } catch {
    clearAdminStorageKeys();
    return false;
  }
}

export function getMembers(): MemberRecord[] {
  return getCachedRead<MemberRecord[]>(KEYS.members, SEED_MEMBERS);
}

export interface MemberVerificationLookup {
  member: MemberRecord | null;
  memberStatus: MemberStatus | null;
  verifiedId: string | null;
}

export async function fetchMemberVerification(
  queryId: string,
): Promise<MemberVerificationLookup> {
  try {
    const res = await fetch(
      `/api/members/verify/${encodeURIComponent(queryId.trim())}`,
      { credentials: "same-origin" },
    );
    if (!res.ok) {
      return { member: null, memberStatus: null, verifiedId: null };
    }
    const data = (await res.json()) as {
      member: MemberRecord | null;
      memberStatus?: MemberStatus | null;
      verifiedId?: string | null;
    };
    return {
      member: data.member ?? null,
      memberStatus: data.memberStatus ?? data.member?.status ?? null,
      verifiedId: data.verifiedId ?? data.member?.memberId ?? null,
    };
  } catch {
    return { member: null, memberStatus: null, verifiedId: null };
  }
}

export async function fetchMemberByVerifyId(
  queryId: string,
): Promise<MemberRecord | null> {
  const res = await fetchMemberVerification(queryId);
  return res.member;
}

export async function addMemberApplication(
  input: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt">,
): Promise<MemberRecord> {
  const { member } = await apiRequest<{ member: MemberRecord }>("/api/members", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return member;
}

export async function updateMemberStatus(
  id: string,
  status: MemberStatus,
): Promise<MemberRecord[]> {
  const { member } = await apiRequest<{ member: MemberRecord }>(
    `/api/members/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
  const updated = getMembers().map((m) => (m.id === id ? member : m));
  safeWrite(KEYS.members, updated);
  return updated;
}

export async function deleteMemberRecord(id: string): Promise<MemberRecord[]> {
  await apiRequest<{ deleted: boolean }>(`/api/members/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  const updated = getMembers().filter((m) => m.id !== id);
  safeWrite(KEYS.members, updated);
  return updated;
}

export function findMemberByVerifyIdFromList(
  list: MemberRecord[],
  queryId: string,
): MemberRecord | undefined {
  const clean = queryId.trim().toUpperCase();
  const normalized = clean
    .replace(/^MEM/, "MM-TS-STATE-")
    .replace(/^MMN/, "MM-TS-STATE-");
  return list.find(
    (m) =>
      m.memberId.toUpperCase() === clean ||
      m.memberId.toUpperCase() === normalized,
  );
}

export function getDonations(): DonationRecord[] {
  return getCachedRead<DonationRecord[]>(KEYS.donations, SEED_DONATIONS);
}

export async function addDonationRecord(
  input: Omit<DonationRecord, "id" | "referenceId" | "status" | "createdAt">,
): Promise<DonationRecord> {
  const { donation } = await apiRequest<{ donation: DonationRecord }>(
    "/api/donations",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
  return donation;
}

export async function updateDonationStatus(
  id: string,
  status: DonationStatus,
): Promise<DonationRecord[]> {
  const { donation } = await apiRequest<{ donation: DonationRecord }>(
    `/api/donations/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
    },
  );
  const updated = getDonations().map((d) => (d.id === id ? donation : d));
  safeWrite(KEYS.donations, updated);
  return updated;
}

export async function deleteDonationRecord(id: string): Promise<DonationRecord[]> {
  await apiRequest<{ deleted: boolean }>(
    `/api/donations/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  const updated = getDonations().filter((d) => d.id !== id);
  safeWrite(KEYS.donations, updated);
  return updated;
}

export function getComplaints(): ComplaintRecord[] {
  return getCachedRead<ComplaintRecord[]>(KEYS.complaints, SEED_COMPLAINTS);
}

export async function addComplaintRecord(
  input: Omit<ComplaintRecord, "id" | "referenceId" | "status" | "createdAt">,
): Promise<ComplaintRecord> {
  const { complaint } = await apiRequest<{ complaint: ComplaintRecord }>(
    "/api/complaints",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
  return complaint;
}

export async function updateComplaintStatus(
  id: string,
  status: ComplaintStatus,
  assignedUnit?: string,
  actionNote?: string,
): Promise<ComplaintRecord[]> {
  const { complaint } = await apiRequest<{ complaint: ComplaintRecord }>(
    `/api/complaints/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status, assignedUnit, actionNote }),
    },
  );
  const updated = getComplaints().map((c) => (c.id === id ? complaint : c));
  safeWrite(KEYS.complaints, updated);
  return updated;
}

export async function trackComplaintRecord(
  referenceId: string,
  phoneNumber: string,
): Promise<ApplicationTrackingResult> {
  const { tracking } = await apiRequest<{ tracking: ApplicationTrackingResult }>(
    "/api/track",
    {
      method: "POST",
      body: JSON.stringify({ referenceId, phoneNumber }),
    },
  );
  return tracking;
}

export async function deleteComplaintRecord(
  id: string,
): Promise<ComplaintRecord[]> {
  await apiRequest<{ deleted: boolean }>(
    `/api/complaints/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  const updated = getComplaints().filter((c) => c.id !== id);
  safeWrite(KEYS.complaints, updated);
  return updated;
}

export function getGalleryItems(): GalleryMediaItem[] {
  return getCachedRead<GalleryMediaItem[]>(KEYS.gallery, INITIAL_GALLERY_ITEMS);
}

export async function addGalleryItem(
  item: Omit<GalleryMediaItem, "id">,
): Promise<GalleryMediaItem[]> {
  const { item: created } = await apiRequest<{ item: GalleryMediaItem }>(
    "/api/gallery",
    {
      method: "POST",
      body: JSON.stringify(item),
    },
  );
  const updated = [created, ...getGalleryItems()];
  safeWrite(KEYS.gallery, updated);
  invalidateClientBootstrapFreshness();
  return updated;
}

export async function updateGalleryItemRecord(
  id: string,
  item: Omit<GalleryMediaItem, "id">,
): Promise<GalleryMediaItem[]> {
  const { item: saved } = await apiRequest<{ item: GalleryMediaItem }>(
    `/api/gallery/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: JSON.stringify(item),
    },
  );
  const updated = getGalleryItems().map((g) => (g.id === id ? saved : g));
  safeWrite(KEYS.gallery, updated);
  invalidateClientBootstrapFreshness();
  return updated;
}

export async function uploadMediaFile(file: File): Promise<{
  url: string;
  filename: string;
  mediaType: "image" | "video";
}> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/upload", {
    method: "POST",
    credentials: "same-origin",
    body: formData,
  });
  const data = (await res.json().catch(() => ({}))) as {
    url?: string;
    filename?: string;
    mediaType?: "image" | "video";
    error?: string;
  };
  if (!res.ok || !data.url) {
    throw new Error(data.error || `Upload failed (${res.status})`);
  }
  return {
    url: data.url,
    filename: data.filename || file.name,
    mediaType: data.mediaType === "video" ? "video" : "image",
  };
}

export async function saveCmsSection<T>(
  locale: PortalLocale,
  section: CmsSectionKey,
  data: T,
): Promise<CmsOverridesState> {
  const { overrides } = await apiRequest<{ overrides: CmsOverridesState }>(
    "/api/content",
    {
      method: "PUT",
      body: JSON.stringify({ locale, section, data }),
    },
  );
  safeWrite(KEYS.cmsOverrides, overrides);
  invalidateClientBootstrapFreshness();
  return overrides;
}

export async function resetCmsSectionToDefault(
  locale: PortalLocale,
  section: CmsSectionKey,
): Promise<CmsOverridesState> {
  const { overrides } = await apiRequest<{ overrides: CmsOverridesState }>(
    "/api/content",
    {
      method: "DELETE",
      body: JSON.stringify({ locale, section }),
    },
  );
  safeWrite(KEYS.cmsOverrides, overrides);
  invalidateClientBootstrapFreshness();
  return overrides;
}

export async function deleteGalleryItem(id: string): Promise<GalleryMediaItem[]> {
  await apiRequest<{ deleted: boolean }>(
    `/api/gallery/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  const updated = getGalleryItems().filter((g) => g.id !== id);
  safeWrite(KEYS.gallery, updated);
  invalidateClientBootstrapFreshness();
  return updated;
}

export async function voteInPoll(optionId: string): Promise<PollOption[]> {
  const res = await apiRequest<PollConfigState & { votedOption: string }>(
    "/api/poll",
    {
      method: "POST",
      body: JSON.stringify({ optionId }),
    },
  );
  safeWrite(KEYS.poll, res.options);
  safeWrite(KEYS.pollConfig, {
    version: res.version ?? 1,
    question: res.question || "",
    questionTe: res.questionTe || "",
    active: Boolean(res.active),
    options: res.options ?? [],
  });
  safeWrite(KEYS.pollVoted, res.votedOption);
  return res.options;
}

export async function saveAdminPollConfig(payload: {
  question: string;
  questionTe: string;
  active: boolean;
  options: { id?: string; label: string; labelEn?: string }[];
  resetVotes?: boolean;
}): Promise<PollConfigState> {
  const res = await apiRequest<PollConfigState & { votedOption: string | null }>(
    "/api/poll",
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
  );
  const next: PollConfigState = {
    version: res.version ?? 1,
    question: res.question || "",
    questionTe: res.questionTe || "",
    active: Boolean(res.active),
    options: res.options ?? [],
  };
  safeWrite(KEYS.poll, next.options);
  safeWrite(KEYS.pollConfig, next);
  invalidateClientBootstrapFreshness();
  if (payload.resetVotes && typeof window !== "undefined") {
    window.localStorage.removeItem(KEYS.pollVoted);
    snapshotCache.delete(KEYS.pollVoted);
    emitStoreChange();
  }
  return next;
}

export async function resetOrClearAdminPoll(
  mode: "reset" | "clear",
): Promise<PollConfigState> {
  const res = await apiRequest<PollConfigState & { votedOption: string | null }>(
    `/api/poll?mode=${mode}`,
    { method: "DELETE" },
  );
  const next: PollConfigState = {
    version: res.version ?? 1,
    question: res.question || "",
    questionTe: res.questionTe || "",
    active: Boolean(res.active),
    options: res.options ?? [],
  };
  safeWrite(KEYS.poll, next.options);
  safeWrite(KEYS.pollConfig, next);
  invalidateClientBootstrapFreshness();
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(KEYS.pollVoted);
    snapshotCache.delete(KEYS.pollVoted);
    emitStoreChange();
  }
  return next;
}

export function recordVisitorSession(): void {
  // Handled cleanly inside single-request bootstrapPublicStore().
}

export function getMembershipDraft<T>(fallback: T): T {
  return getCachedRead<T>(KEYS.membershipDraft, fallback);
}

export function useMembershipDraft<T>(fallback: T): T {
  return useSyncExternalStore(
    subscribeStore,
    () => getCachedRead<T>(KEYS.membershipDraft, fallback),
    () => fallback,
  );
}

export function saveMembershipDraft<T>(draft: T): void {
  safeWrite(KEYS.membershipDraft, draft);
}

export function clearMembershipDraft(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEYS.membershipDraft);
  snapshotCache.delete(KEYS.membershipDraft);
  emitStoreChange();
}

export async function refreshAdminSessionStatus(): Promise<{
  authenticated: boolean;
  mfaEnabled: boolean;
}> {
  try {
    const res = await apiRequest<{ authenticated: boolean; mfaEnabled?: boolean }>(
      "/api/auth/session",
    );
    adminMfaConfigured = Boolean(res.mfaEnabled);
    adminSessionAuthenticated = Boolean(res.authenticated);
    emitStoreChange();
    return {
      authenticated: adminSessionAuthenticated,
      mfaEnabled: adminMfaConfigured,
    };
  } catch {
    return { authenticated: false, mfaEnabled: adminMfaConfigured };
  }
}

export async function loginAdminDetailed(
  username: string,
  password: string,
  otp?: string,
): Promise<{
  ok: boolean;
  error?: string;
  mfaRequired?: boolean;
}> {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, otp: otp || "" }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      authenticated?: boolean;
      error?: string;
      mfaRequired?: boolean;
    };
    if (res.ok && data.authenticated && typeof window !== "undefined") {
      adminSessionAuthenticated = true;
      const loaded = await bootstrapAdminStore(true);
      return { ok: loaded, error: loaded ? undefined : "Failed to initialize admin session." };
    }
    if (data.mfaRequired) {
      adminMfaConfigured = true;
      emitStoreChange();
    }
    return {
      ok: false,
      error: data.error || `Authentication failed (${res.status})`,
      mfaRequired: Boolean(data.mfaRequired),
    };
  } catch {
    return { ok: false, error: "Network error while attempting sign-in." };
  }
}

export async function loginAdmin(
  username: string,
  password: string,
  otp?: string,
): Promise<boolean> {
  const result = await loginAdminDetailed(username, password, otp);
  return result.ok;
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiRequest<{ authenticated: boolean }>("/api/auth/logout", {
      method: "POST",
    });
  } catch {
    // Ignore network error during logout cleanup
  }
  clearAdminStorageKeys();
}
