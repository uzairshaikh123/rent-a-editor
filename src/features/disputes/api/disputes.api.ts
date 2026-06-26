import { apiFetch } from "@/lib/api/client";

export interface DisputeRecord {
  id: string;
  projectId: string;
  projectTitle: string;
  creatorId: string;
  creatorName: string;
  editorId?: string;
  editorName?: string;
  raisedById: string;
  raisedByName: string;
  reason: string;
  details?: string;
  status: "open" | "escalated" | "resolved";
  amount: number;
  createdAt: string;
  resolvedAt?: string;
}

export const disputesApi = {
  listMine: () => apiFetch<DisputeRecord[]>("/disputes/mine"),

  getForProject: (projectId: string) =>
    apiFetch<DisputeRecord | null>(`/disputes/project/${projectId}`),

  create: (input: { projectId: string; reason: string; details?: string }) =>
    apiFetch<DisputeRecord>("/disputes", {
      method: "POST",
      body: JSON.stringify(input),
    }),
};
