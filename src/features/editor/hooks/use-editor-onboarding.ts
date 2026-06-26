"use client";

import { editorApi } from "@/features/editor/api/editor.api";
import { editorQueryKeys } from "@/features/editor/constants/query-keys";
import { useAuth } from "@/providers/auth-provider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEditorOnboardingQuery(enabled?: boolean) {
  const { user } = useAuth();
  const isEditor = user?.role === "editor";
  const shouldFetch = enabled ?? isEditor;

  return useQuery({
    queryKey: editorQueryKeys.onboarding(),
    queryFn: () => editorApi.getOnboarding(),
    enabled: shouldFetch && isEditor,
    staleTime: 60_000,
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

export function useSyncPortfolioBatchMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorApi.syncPortfolioBatch,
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
