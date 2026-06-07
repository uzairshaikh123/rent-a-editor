import type { AuthUser } from "@/features/auth/types/auth.types";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import { getItem, removeItem, setItem } from "@/lib/storage/client";

/** Matches server default JWT_ACCESS_EXPIRES_IN (5m) — refresh before expiry */
export const ACCESS_TOKEN_TTL_MS = 5 * 60 * 1000;
export const SESSION_REFRESH_INTERVAL_MS = Math.floor(ACCESS_TOKEN_TTL_MS * 0.8);

/** Tokens live in httpOnly cookies — only cache user profile client-side */
export function getStoredUser(): AuthUser | null {
  return getItem<AuthUser | null>(STORAGE_KEYS.USER, null);
}

export function persistAuthUser(user: AuthUser) {
  setItem(STORAGE_KEYS.USER, user);
}

export function clearAuthSession() {
  removeItem(STORAGE_KEYS.USER);
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  }
}
