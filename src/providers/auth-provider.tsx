"use client";

import type { User } from "@/types";
import { authQueryKeys } from "@/features/auth/constants/query-keys";
import { useCurrentUserQuery } from "@/features/auth/hooks/use-current-user";
import { authApi } from "@/features/auth/api/auth.api";
import {
  clearAuthSession,
  getStoredUser,
  isGuestAuthResolved,
  isSessionRevoked,
  persistAuthUser,
  SESSION_REFRESH_INTERVAL_MS,
} from "@/features/auth/services/auth-session";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

const AUTH_PAGES = new Set(["/login", "/signup", "/admin/login"]);

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  refresh: () => void;
  signOut: () => void;
  setUser: (user: User | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const isAuthPage = AUTH_PAGES.has(pathname);

  const {
    data: fetchedUser,
    isPending,
    refetch,
  } = useCurrentUserQuery(isClient && !isAuthPage);

  const storedUser = getStoredUser();
  const guestResolved = isGuestAuthResolved();

  const user = fetchedUser ?? storedUser ?? null;
  const authKnown =
    fetchedUser !== undefined || storedUser !== null || guestResolved;
  const loading = !isClient || (isPending && !authKnown);
  const isAuthenticated = !!user;

  useEffect(() => {
    const onLogout = () => {
      queryClient.setQueryData(authQueryKeys.me(), null);
    };
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
  }, [queryClient]);

  useEffect(() => {
    if (!isClient || isAuthPage || !isAuthenticated) return;

    let active = true;

    async function refreshTokens() {
      if (isSessionRevoked()) return;
      try {
        const data = await authApi.refresh();
        if (!active || isSessionRevoked()) return;
        persistAuthUser(data.user);
        queryClient.setQueryData(authQueryKeys.me(), data.user);
      } catch {
        // apiFetch clears session only when refresh token is invalid
      }
    }

    void refreshTokens();
    const intervalId = window.setInterval(refreshTokens, SESSION_REFRESH_INTERVAL_MS);

    const onVisible = () => {
      if (document.visibilityState === "visible") void refreshTokens();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [isClient, isAuthPage, isAuthenticated, queryClient]);

  const refresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const signOut = useCallback(() => {
    clearAuthSession();
    queryClient.clear();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("auth:logout"));
      void authApi.logout().catch(() => {});
      window.location.assign("/login");
    }
  }, [queryClient]);

  const setUser = useCallback(
    (next: User | null) => {
      if (next) {
        persistAuthUser(next);
      } else {
        clearAuthSession();
      }
      queryClient.setQueryData(authQueryKeys.me(), next);
    },
    [queryClient]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        refresh,
        signOut,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
