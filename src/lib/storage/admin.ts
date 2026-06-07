import {
  ADMIN_STATS,
  MOCK_ADMIN_PROJECTS,
  MOCK_ADMIN_USERS,
  MOCK_DISPUTES,
  MOCK_MODERATION,
  MOCK_VERIFICATIONS,
} from "@/lib/mock/admin-data";
import type {
  AdminUserRecord,
  Dispute,
  ModerationItem,
  Project,
  VerificationRequest,
  VerificationStatus,
} from "@/types";
import { getItem, setItem } from "./client";
import { STORAGE_KEYS } from "./keys";

export function getAdminStats() {
  const verifications = getVerifications();
  const disputes = getDisputes();
  const pending = verifications.filter((v) => v.status === "pending_review").length;
  const openDisputes = disputes.filter((d) => d.status === "open" || d.status === "escalated").length;

  return {
    ...ADMIN_STATS,
    pendingReviews: pending || ADMIN_STATS.pendingReviews,
    openDisputes: openDisputes || ADMIN_STATS.openDisputes,
  };
}

export function getAdminUsers(): AdminUserRecord[] {
  return getItem(STORAGE_KEYS.ADMIN_USERS, MOCK_ADMIN_USERS);
}

export function updateAdminUser(id: string, updates: Partial<AdminUserRecord>) {
  const users = getAdminUsers().map((u) => (u.id === id ? { ...u, ...updates } : u));
  setItem(STORAGE_KEYS.ADMIN_USERS, users);
  return users;
}

export function getVerifications(): VerificationRequest[] {
  return getItem(STORAGE_KEYS.ADMIN_VERIFICATIONS, MOCK_VERIFICATIONS);
}

export function updateVerification(id: string, status: VerificationStatus) {
  const list = getVerifications().map((v) =>
    v.id === id ? { ...v, status } : v
  );
  setItem(STORAGE_KEYS.ADMIN_VERIFICATIONS, list);
  return list;
}

export function getAdminProjects(): Project[] {
  return getItem(STORAGE_KEYS.PROJECTS, MOCK_ADMIN_PROJECTS);
}

export function getDisputes(): Dispute[] {
  return getItem(STORAGE_KEYS.ADMIN_DISPUTES, MOCK_DISPUTES);
}

export function updateDispute(id: string, status: Dispute["status"]) {
  const list = getDisputes().map((d) => (d.id === id ? { ...d, status } : d));
  setItem(STORAGE_KEYS.ADMIN_DISPUTES, list);
  return list;
}

export function getModerationQueue(): ModerationItem[] {
  return getItem(STORAGE_KEYS.ADMIN_MODERATION, MOCK_MODERATION);
}

export function updateModeration(id: string, status: ModerationItem["status"]) {
  const list = getModerationQueue().map((m) =>
    m.id === id ? { ...m, status } : m
  );
  setItem(STORAGE_KEYS.ADMIN_MODERATION, list);
  return list;
}

export function getFeaturedEditorIds(): string[] {
  return getItem(STORAGE_KEYS.ADMIN_FEATURED, ["1", "2", "3", "6", "10"]);
}

export function saveFeaturedEditorIds(ids: string[]) {
  setItem(STORAGE_KEYS.ADMIN_FEATURED, ids);
}

export function toggleFeaturedEditor(id: string): string[] {
  const ids = getFeaturedEditorIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  saveFeaturedEditorIds(next);
  return next;
}

export function initializeAdminData() {
  if (typeof window === "undefined") return;
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_VERIFICATIONS)) {
    setItem(STORAGE_KEYS.ADMIN_VERIFICATIONS, MOCK_VERIFICATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_DISPUTES)) {
    setItem(STORAGE_KEYS.ADMIN_DISPUTES, MOCK_DISPUTES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_MODERATION)) {
    setItem(STORAGE_KEYS.ADMIN_MODERATION, MOCK_MODERATION);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_USERS)) {
    setItem(STORAGE_KEYS.ADMIN_USERS, MOCK_ADMIN_USERS);
  }
}
