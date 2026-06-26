import { disputesApi } from "@/features/disputes/api/disputes.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const disputeQueryKeys = {
  all: ["disputes"] as const,
  mine: () => [...disputeQueryKeys.all, "mine"] as const,
  project: (projectId: string) =>
    [...disputeQueryKeys.all, "project", projectId] as const,
};

export function useProjectDisputeQuery(projectId: string, enabled = true) {
  return useQuery({
    queryKey: disputeQueryKeys.project(projectId),
    queryFn: () => disputesApi.getForProject(projectId),
    enabled: enabled && !!projectId,
    staleTime: 30_000,
  });
}

export function useCreateDisputeMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: disputesApi.create,
    onSuccess: (data) => {
      queryClient.setQueryData(disputeQueryKeys.project(data.projectId), data);
      queryClient.invalidateQueries({ queryKey: disputeQueryKeys.mine() });
    },
  });
}
