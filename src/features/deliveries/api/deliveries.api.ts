import { apiFetch } from "@/lib/api/client";
import type { Delivery } from "@/types";

export const deliveriesApi = {
  getByProject: (projectId: string) =>
    apiFetch<{ delivery: Delivery | null }>(`/projects/${projectId}/delivery`),

  submit: (projectId: string, input: { videoUrl: string; notes?: string }) =>
    apiFetch<{ delivery: Delivery }>(`/projects/${projectId}/delivery`, {
      method: "POST",
      body: JSON.stringify(input),
    }),

  review: (projectId: string, action: "approve" | "revision") =>
    apiFetch<{ delivery: Delivery }>(`/projects/${projectId}/delivery/review`, {
      method: "POST",
      body: JSON.stringify({ action }),
    }),
};
