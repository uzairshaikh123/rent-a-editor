"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/features/auth/api/auth.api";
import { authQueryKeys } from "@/features/auth/constants/query-keys";
import { clearAuthSession, persistAuthUser } from "@/features/auth/services/auth-session";
import type {
  GoogleOAuthInput,
  LoginInput,
  RegisterInput,
} from "@/features/auth/types/auth.types";

export function useLoginMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: LoginInput) => authApi.login(input),
    onSuccess: (data) => {
      persistAuthUser(data.user);
      queryClient.setQueryData(authQueryKeys.me(), data.user);
    },
  });
}

export function useGoogleOAuthMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: GoogleOAuthInput) => authApi.googleOAuth(input),
    onSuccess: (data) => {
      persistAuthUser(data.user);
      queryClient.setQueryData(authQueryKeys.me(), data.user);
    },
  });
}

export function useRegisterMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: RegisterInput) => authApi.register(input),
    onSuccess: (data) => {
      persistAuthUser(data.user);
      queryClient.setQueryData(authQueryKeys.me(), data.user);
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      try {
        await authApi.logout();
      } finally {
        clearAuthSession();
      }
    },
    onSettled: () => {
      queryClient.setQueryData(authQueryKeys.me(), null);
      queryClient.removeQueries({ queryKey: authQueryKeys.all });
    },
  });
}
