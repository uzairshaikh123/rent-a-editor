"use client";

import { contractsApi } from "@/features/contracts/api/contracts.api";
import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProjectDealQuery(projectId: string, enabled = true) {
  return useQuery({
    queryKey: contractQueryKeys.deal(projectId),
    queryFn: async () => {
      const data = await contractsApi.getDeal(projectId);
      return data;
    },
    enabled: enabled && !!projectId,
  });
}

function invalidateDeal(queryClient: ReturnType<typeof useQueryClient>, projectId: string) {
  queryClient.invalidateQueries({ queryKey: contractQueryKeys.deal(projectId) });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
}

export function useProposeBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { proposedBudget: number; message?: string }) =>
      contractsApi.propose(projectId, body),
    onSuccess: () => invalidateDeal(queryClient, projectId),
  });
}

export function useCounterBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { proposedBudget: number; message?: string }) =>
      contractsApi.counter(projectId, body),
    onSuccess: () => invalidateDeal(queryClient, projectId),
  });
}

export function useConfirmBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => contractsApi.confirm(projectId),
    onSuccess: () => invalidateDeal(queryClient, projectId),
  });
}

export function useHoldFundsMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => contractsApi.holdFunds(projectId),
    onSuccess: () => invalidateDeal(queryClient, projectId),
  });
}

export function useReleaseFundsMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => contractsApi.releaseFunds(projectId),
    onSuccess: () => invalidateDeal(queryClient, projectId),
  });
}
