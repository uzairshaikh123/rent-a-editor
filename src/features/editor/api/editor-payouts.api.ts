import { editorApi } from "@/features/editor/api/editor.api";
import { apiFetch } from "@/lib/api/client";

export const editorPayoutsApi = {
  getPayouts: () =>
    apiFetch<{
      totalEarnings: number;
      pendingEscrow: number;
      completedPayouts: number;
      payouts: {
        id: string;
        projectId: string;
        amount: number;
        status: string;
        releasedAt: string;
        projectTitle: string;
      }[];
    }>("/editor/payouts"),

  listDeliveries: () =>
    apiFetch<{
      deliveries: {
        id: string;
        projectId: string;
        videoUrl: string;
        notes: string;
        status: string;
        deliveredAt?: string;
        projectTitle: string;
        projectStatus: string;
      }[];
    }>("/editor/deliveries"),
};

export { editorApi };
