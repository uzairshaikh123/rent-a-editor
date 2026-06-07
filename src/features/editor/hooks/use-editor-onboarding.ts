"use client";

import { editorApi } from "@/features/editor/api/editor.api";
import { editorQueryKeys } from "@/features/editor/constants/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEditorOnboardingQuery(enabled = true) {
  return useQuery({
    queryKey: editorQueryKeys.onboarding(),
    queryFn: () => editorApi.getOnboarding(),
    enabled,
    refetchInterval: (query) => {
      const status = query.state.data?.verification.status;
      return status === "pending_review" ? 2000 : false;
    },
  });
}

export function useUpdateEditorProfileMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(editorQueryKeys.onboarding(), data);
    },
  });
}

export function useAddPortfolioItemMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.addPortfolioItem,
    onSuccess: (data) => {
      queryClient.setQueryData(editorQueryKeys.onboarding(), data);
    },
  });
}

export function useRemovePortfolioItemMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.removePortfolioItem,
    onSuccess: (data) => {
      queryClient.setQueryData(editorQueryKeys.onboarding(), data);
    },
  });
}

export function useUpdateVerificationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.updateVerification,
    onSuccess: (data) => {
      queryClient.setQueryData(editorQueryKeys.onboarding(), data);
    },
  });
}

export function useSubmitVerificationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.submitVerification,
    onSuccess: (data) => {
      queryClient.setQueryData(editorQueryKeys.onboarding(), data);
    },
  });
}
