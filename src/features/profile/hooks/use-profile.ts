"use client";

import { authQueryKeys } from "@/features/auth/constants/query-keys";
import { persistAuthUser } from "@/features/auth/services/auth-session";
import { profileApi } from "@/features/profile/api/profile.api";
import type { UpdateProfileInput } from "@/features/profile/api/profile.api";
import { profileQueryKeys } from "@/features/profile/constants/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProfileQuery(enabled = true) {
  return useQuery({
    queryKey: profileQueryKeys.me(),
    queryFn: async () => {
      const { profile } = await profileApi.getMe();
      return profile;
    },
    enabled,
  });
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateProfileInput) => profileApi.updateMe(input),
    onSuccess: (data) => {
      queryClient.setQueryData(profileQueryKeys.me(), data.profile);
      queryClient.setQueryData(authQueryKeys.me(), data.profile);
      persistAuthUser(data.profile);
    },
  });
}
