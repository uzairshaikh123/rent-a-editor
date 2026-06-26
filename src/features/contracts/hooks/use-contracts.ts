"use client";

import { contractsApi } from "@/features/contracts/api/contracts.api";
import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import type { ProjectDeal } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProjectDealQuery(projectId: string, enabled = true) {
  return useQuery({
    queryKey: contractQueryKeys.deal(projectId),
    queryFn: () => contractsApi.getDeal(projectId),
    enabled: enabled && !!projectId,
  });
}

function invalidateDeal(queryClient: ReturnType<typeof useQueryClient>, projectId: string) {
  queryClient.invalidateQueries({ queryKey: contractQueryKeys.deal(projectId) });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
}

function setDealCache(
  queryClient: ReturnType<typeof useQueryClient>,
  projectId: string,
  deal: ProjectDeal
) {
  queryClient.setQueryData(contractQueryKeys.deal(projectId), deal);
  invalidateDeal(queryClient, projectId);
}

export function useProposeBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { proposedBudget: number; message?: string }) =>
      contractsApi.propose(projectId, body),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
  });
}

export function useCounterBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { proposedBudget: number; message?: string }) =>
      contractsApi.counter(projectId, body),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
  });
}

export function useEditorCounterBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { proposedBudget: number; message?: string }) =>
      contractsApi.editorCounter(projectId, body),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
  });
}

export function useRejectProposalMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: { message?: string } = {}) =>
      contractsApi.reject(projectId, body),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
  });
}

export function useConfirmBudgetMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => contractsApi.confirm(projectId),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
  });
}

export function useSignContractMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => contractsApi.sign(projectId),
    onSuccess: (deal) => setDealCache(queryClient, projectId, deal),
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
