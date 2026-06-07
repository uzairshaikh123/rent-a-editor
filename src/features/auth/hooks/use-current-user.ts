"use client";

import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/features/auth/api/auth.api";
import { authQueryKeys } from "@/features/auth/constants/query-keys";
import { getStoredUser, persistAuthUser } from "@/features/auth/services/auth-session";
import { ApiError } from "@/lib/api/client";

export function useCurrentUserQuery(enabled = true) {
  return useQuery({
    queryKey: authQueryKeys.me(),
    queryFn: async () => {
      const { user } = await authApi.me();
      persistAuthUser(user);
      return user;
    },
    enabled,
    initialData: () => getStoredUser() ?? undefined,
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && (error.status === 401 || error.status === 429)) {
        return false;
      }
      return failureCount < 1;
    },
  });
}
