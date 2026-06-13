"use client";

import {
  paymentsApi,
  redirectToPaymentCheckout,
} from "@/features/payments/api/payments.api";
import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useInitiatePaymentMutation(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => paymentsApi.initiate(projectId),
    onSuccess: (data) => {
      redirectToPaymentCheckout(data);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: contractQueryKeys.deal(projectId) });
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.detail(projectId) });
    },
  });
}
