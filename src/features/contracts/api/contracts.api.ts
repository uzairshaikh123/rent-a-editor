import { apiFetch } from "@/lib/api/client";
import type { BudgetProposal, ProjectContract, ProjectDeal } from "@/types";

export const contractsApi = {
  getDeal: (projectId: string) => apiFetch<ProjectDeal>(`/projects/${projectId}/deal`),

  propose: (
    projectId: string,
    body: { proposedBudget: number; message?: string }
  ) => apiFetch<ProjectDeal>(`/projects/${projectId}/deal/propose`, {
    method: "POST",
    body: JSON.stringify(body),
  }),

  counter: (
    projectId: string,
    body: { proposedBudget: number; message?: string }
  ) => apiFetch<ProjectDeal>(`/projects/${projectId}/deal/counter`, {
    method: "POST",
    body: JSON.stringify(body),
  }),

  editorCounter: (
    projectId: string,
    body: { proposedBudget: number; message?: string }
  ) => apiFetch<ProjectDeal>(`/projects/${projectId}/deal/editor-counter`, {
    method: "POST",
    body: JSON.stringify(body),
  }),

  reject: (projectId: string, body: { message?: string } = {}) =>
    apiFetch<ProjectDeal>(`/projects/${projectId}/deal/reject`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  confirm: (projectId: string) =>
    apiFetch<ProjectDeal>(`/projects/${projectId}/deal/confirm`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  sign: (projectId: string) =>
    apiFetch<ProjectDeal>(`/projects/${projectId}/deal/sign`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  holdFunds: (projectId: string) =>
    apiFetch<{ contract: ProjectContract } & Pick<ProjectDeal, "view" | "context">>(
      `/projects/${projectId}/deal/hold`,
      {
        method: "POST",
        body: JSON.stringify({}),
      }
    ),

  releaseFunds: (projectId: string) =>
    apiFetch<{ contract: ProjectContract } & Pick<ProjectDeal, "view" | "context">>(
      `/projects/${projectId}/deal/release`,
      {
        method: "POST",
        body: JSON.stringify({}),
      }
    ),
};
