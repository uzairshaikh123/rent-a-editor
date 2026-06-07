"use client";

import { deliveriesApi } from "@/features/deliveries/api/deliveries.api";
import { deliveriesQueryKeys } from "@/features/deliveries/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProjectDeliveryQuery(projectId: string, enabled = true) {
  return useQuery({
    queryKey: deliveriesQueryKeys.byProject(projectId),
    queryFn: async () => {
      const { delivery } = await deliveriesApi.getByProject(projectId);
      return delivery;
    },
    enabled: enabled && !!projectId,
  });
}

function invalidateDelivery(
  queryClient: ReturnType<typeof useQueryClient>,
  projectId: string
) {
  queryClient.invalidateQueries({
    queryKey: deliveriesQueryKeys.byProject(projectId),
  });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
  queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
}

export function useSubmitDeliveryMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      projectId: string;
      videoUrl: string;
      notes?: string;
    }) =>
      deliveriesApi.submit(input.projectId, {
        videoUrl: input.videoUrl,
        notes: input.notes,
      }),
    onSuccess: (_, { projectId }) => invalidateDelivery(queryClient, projectId),
  });
}

export function useReviewDeliveryMutation(projectId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (action: "approve" | "revision") =>
      deliveriesApi.review(projectId, action),
    onSuccess: () => invalidateDelivery(queryClient, projectId),
  });
}
