"use client";

import {
  adminApi,
  type AdminUsersSort,
} from "@/features/admin/api/admin.api";
import { adminQueryKeys } from "@/features/admin/constants/query-keys";
import type { VerificationStatus } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useAdminStatsQuery() {
  return useQuery({
    queryKey: adminQueryKeys.stats(),
    queryFn: () => adminApi.getStats(),
    staleTime: 30_000,
  });
}

export function useAdminUsersQuery(params: {
  role: "creator" | "editor";
  page: number;
  limit: number;
  sort: AdminUsersSort;
  order: "asc" | "desc";
  search?: string;
  status?: "active" | "suspended" | "all";
}) {
  return useQuery({
    queryKey: adminQueryKeys.users(params),
    queryFn: () => adminApi.listUsers(params),
    staleTime: 15_000,
  });
}

export function useUpdateAdminUserStatusMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "active" | "suspended";
    }) => adminApi.updateUserStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.all });
    },
  });
}

export function useAdminDisputesQuery(
  status: "all" | "open" | "escalated" | "resolved" = "all"
) {
  return useQuery({
    queryKey: adminQueryKeys.disputes(status),
    queryFn: () => adminApi.listDisputes(status),
    staleTime: 15_000,
  });
}

export function useUpdateAdminDisputeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "open" | "escalated" | "resolved";
    }) => adminApi.updateDispute(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.disputes() });
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.stats() });
    },
  });
}

export function useAdminProjectsQuery() {
  return useQuery({
    queryKey: adminQueryKeys.projects(),
    queryFn: () => adminApi.listProjects(),
    staleTime: 30_000,
  });
}

export function useAdminModerationQuery() {
  return useQuery({
    queryKey: adminQueryKeys.moderation(),
    queryFn: () => adminApi.listModeration(),
    staleTime: 30_000,
  });
}

export function useAdminVerificationsQuery(
  status: "all" | VerificationStatus = "pending_review"
) {
  return useQuery({
    queryKey: adminQueryKeys.verifications(status),
    queryFn: () => adminApi.listVerifications(status),
    staleTime: 15_000,
  });
}

export function useAdminVerificationDetailQuery(id: string | null) {
  return useQuery({
    queryKey: adminQueryKeys.verification(id ?? ""),
    queryFn: () => adminApi.getVerification(id!),
    enabled: !!id,
    staleTime: 10_000,
  });
}

export function useReviewVerificationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      decision,
    }: {
      id: string;
      decision: "approved" | "rejected";
    }) => adminApi.reviewVerification(id, decision),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.stats() });
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.all });
      queryClient.setQueryData(adminQueryKeys.verification(data.id), data);
    },
  });
}
