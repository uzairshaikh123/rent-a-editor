"use client";

import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/features/auth/api/auth.api";
import { authQueryKeys } from "@/features/auth/constants/query-keys";
import type { AuthUser } from "@/features/auth/types/auth.types";
import {
  clearAuthSession,
  getStoredUser,
  isGuestAuthResolved,
  isSessionRevoked,
  persistAuthUser,
} from "@/features/auth/services/auth-session";
import { ApiError } from "@/lib/api/client";

function readInitialAuthUser(): AuthUser | null | undefined {
  const stored = getStoredUser();
  if (stored) return stored;
  if (isGuestAuthResolved()) return null;
  return undefined;
}

export function useCurrentUserQuery(enabled = true) {
  return useQuery({
    queryKey: authQueryKeys.me(),
    queryFn: async (): Promise<AuthUser | null> => {
      if (isSessionRevoked()) return null;
      try {
        const { user } = await authApi.me();
        persistAuthUser(user);
        return user;
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearAuthSession();
          return null;
        }
        throw error;
      }
    },
    enabled,
    initialData: readInitialAuthUser,
    staleTime: 30 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
    refetchOnMount: (query) => {
      if (query.state.data !== undefined) return false;
      return true;
    },
    retry: (failureCount, error) => {
      if (error instanceof ApiError && (error.status === 401 || error.status === 429)) {
        return false;
      }
      return failureCount < 1;
    },
  });
}
