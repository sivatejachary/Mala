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
  adminToken: "adminToken",
  locale: "mm_portal_lang_v1",
  region: "mm_portal_region_v1",
} as const;

const STORE_EVENT = "mm-portal-store-change";

const snapshotCache = new Map<string, { raw: string | null; value: unknown }>();
let publicBootstrapped = false;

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
      return Boolean(window.localStorage.getItem(KEYS.adminToken));
    },
    () => false,
  );
}

/** Syncs public gallery, poll, and session status from Node.js backend once on mount. */
export async function bootstrapPublicStore(): Promise<void> {
  if (typeof window === "undefined" || publicBootstrapped) return;
  publicBootstrapped = true;

  try {
    const [galleryRes, pollRes, sessionRes, contentRes] = await Promise.all([
      apiRequest<{ items: GalleryMediaItem[] }>("/api/gallery"),
      apiRequest<PollConfigState & { votedOption: string | null }>("/api/poll"),
      apiRequest<{ authenticated: boolean }>("/api/auth/session"),
      apiRequest<{ overrides: CmsOverridesState }>("/api/content"),
    ]);

    safeWrite(KEYS.gallery, galleryRes.items);
    safeWrite(KEYS.poll, pollRes.options);
    safeWrite(KEYS.pollConfig, {
      question: pollRes.question || "",
      questionTe: pollRes.questionTe || "",
      active: Boolean(pollRes.active),
      options: pollRes.options ?? [],
    });
    safeWrite(KEYS.cmsOverrides, contentRes.overrides);
    if (pollRes.votedOption) {
      safeWrite(KEYS.pollVoted, pollRes.votedOption);
    } else if (typeof window !== "undefined") {
      window.localStorage.removeItem(KEYS.pollVoted);
      snapshotCache.delete(KEYS.pollVoted);
      emitStoreChange();
    }
    if (sessionRes.authenticated) {
      window.localStorage.setItem(KEYS.adminToken, "mm-session-active");
      emitStoreChange();
    } else if (window.localStorage.getItem(KEYS.adminToken)) {
      window.localStorage.removeItem(KEYS.adminToken);
      emitStoreChange();
    }
  } catch {
    publicBootstrapped = false;
  }
}

/** Verifies admin session cookie with the backend and loads protected admin datasets. */
export async function bootstrapAdminStore(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    const session = await apiRequest<{ authenticated: boolean }>("/api/auth/session");
    if (!session.authenticated) {
      window.localStorage.removeItem(KEYS.adminToken);
      emitStoreChange();
      return false;
    }

    window.localStorage.setItem(KEYS.adminToken, "mm-session-active");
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
      question: pollRes.question || "",
      questionTe: pollRes.questionTe || "",
      active: Boolean(pollRes.active),
      options: pollRes.options ?? [],
    });
    return true;
  } catch {
    return false;
  }
}

export function getMembers(): MemberRecord[] {
  return getCachedRead<MemberRecord[]>(KEYS.members, SEED_MEMBERS);
}

export async function fetchMemberByVerifyId(
  queryId: string,
): Promise<MemberRecord | null> {
  try {
    const res = await fetch(
      `/api/members/verify/${encodeURIComponent(queryId.trim())}`,
      { credentials: "same-origin" },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { member: MemberRecord | null };
    return data.member;
  } catch {
    return findMemberByVerifyIdFromList(getMembers(), queryId) ?? null;
  }
}

export async function addMemberApplication(
  input: Omit<MemberRecord, "id" | "memberId" | "status" | "createdAt">,
): Promise<MemberRecord> {
  const { member } = await apiRequest<{ member: MemberRecord }>("/api/members", {
    method: "POST",
    body: JSON.stringify(input),
  });
  safeWrite(KEYS.members, [member, ...getMembers()]);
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
  safeWrite(KEYS.donations, [donation, ...getDonations()]);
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
  safeWrite(KEYS.complaints, [complaint, ...getComplaints()]);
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
  return overrides;
}

export async function deleteGalleryItem(id: string): Promise<GalleryMediaItem[]> {
  await apiRequest<{ deleted: boolean }>(
    `/api/gallery/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  const updated = getGalleryItems().filter((g) => g.id !== id);
  safeWrite(KEYS.gallery, updated);
  return updated;
}

export async function voteInPoll(optionId: string): Promise<PollOption[]> {
  const current = getCachedRead<PollOption[]>(KEYS.poll, INITIAL_POLL.options);
  try {
    const res = await apiRequest<PollConfigState & { votedOption: string }>(
      "/api/poll",
      {
        method: "POST",
        body: JSON.stringify({ optionId }),
      },
    );
    safeWrite(KEYS.poll, res.options);
    safeWrite(KEYS.pollConfig, {
      question: res.question || "",
      questionTe: res.questionTe || "",
      active: Boolean(res.active),
      options: res.options ?? [],
    });
    safeWrite(KEYS.pollVoted, res.votedOption);
    return res.options;
  } catch {
    return current;
  }
}

export async function saveAdminPollConfig(payload: {
  question: string;
  questionTe: string;
  active: boolean;
  options: { id?: string; label: string }[];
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
    question: res.question || "",
    questionTe: res.questionTe || "",
    active: Boolean(res.active),
    options: res.options ?? [],
  };
  safeWrite(KEYS.poll, next.options);
  safeWrite(KEYS.pollConfig, next);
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
    question: res.question || "",
    questionTe: res.questionTe || "",
    active: Boolean(res.active),
    options: res.options ?? [],
  };
  safeWrite(KEYS.poll, next.options);
  safeWrite(KEYS.pollConfig, next);
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(KEYS.pollVoted);
    snapshotCache.delete(KEYS.pollVoted);
    emitStoreChange();
  }
  return next;
}

export function recordVisitorSession(): void {
  if (typeof window === "undefined") return;
  const sessionFlag = window.sessionStorage.getItem("mm_visited_session");
  if (!sessionFlag) {
    window.sessionStorage.setItem("mm_visited_session", "1");
    void apiRequest<{ visitors: number }>("/api/stats/visit", { method: "POST" })
      .then((res) => safeWrite(KEYS.visitorCount, res.visitors))
      .catch(() => {
        const current = getCachedRead<number>(KEYS.visitorCount, 1);
        safeWrite(KEYS.visitorCount, Math.max(1, current) + 1);
      });
  }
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

export async function loginAdmin(
  username: string,
  password: string,
): Promise<boolean> {
  try {
    const res = await apiRequest<{ authenticated: boolean }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    if (res.authenticated && typeof window !== "undefined") {
      window.localStorage.setItem(KEYS.adminToken, "mm-session-active");
      emitStoreChange();
      await bootstrapAdminStore();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await apiRequest<{ authenticated: boolean }>("/api/auth/logout", {
      method: "POST",
    });
  } catch {
    // Ignore network error during logout cleanup
  }
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEYS.adminToken);
  emitStoreChange();
}
