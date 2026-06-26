import type { AuthUser } from "@/features/auth/types/auth.types";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { getItem, removeItem, setItem } from "@/lib/storage/client";

/** Matches server default JWT_ACCESS_EXPIRES_IN (5m) — refresh before expiry */
export const ACCESS_TOKEN_TTL_MS = 5 * 60 * 1000;
export const SESSION_REFRESH_INTERVAL_MS = Math.floor(ACCESS_TOKEN_TTL_MS * 0.8);

/** Tokens live in httpOnly cookies — only cache user profile client-side */
let sessionRevoked = false;

export function isSessionRevoked(): boolean {
  return sessionRevoked;
}

function markSessionRevoked() {
  sessionRevoked = true;
}

function clearSessionRevoked() {
  sessionRevoked = false;
}

export function getStoredUser(): AuthUser | null {
  return getItem<AuthUser | null>(STORAGE_KEYS.USER, null);
}

/** True after we confirmed the visitor has no active session (cached client-side). */
export function isGuestAuthResolved(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEYS.AUTH_GUEST_RESOLVED) === "1";
}

export function markGuestAuthResolved() {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.AUTH_GUEST_RESOLVED, "1");
}

export function clearGuestAuthResolved() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.AUTH_GUEST_RESOLVED);
}

export function persistAuthUser(user: AuthUser) {
  clearSessionRevoked();
  clearGuestAuthResolved();
  setItem(STORAGE_KEYS.USER, user);
}

export function clearAuthSession() {
  markSessionRevoked();
  removeItem(STORAGE_KEYS.USER);
  markGuestAuthResolved();
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  }
}
