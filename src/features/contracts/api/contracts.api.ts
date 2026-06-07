import { apiFetch } from "@/lib/api/client";
import type { BudgetProposal, ProjectContract, ProjectDeal } from "@/types";

export const contractsApi = {
  getDeal: (projectId: string) =>
    apiFetch<{ proposal: ProjectDeal["proposal"]; contract: ProjectDeal["contract"] }>(
      `/projects/${projectId}/deal`
    ),

  propose: (
    projectId: string,
    body: { proposedBudget: number; message?: string }
  ) =>
    apiFetch<{
      proposal: BudgetProposal;
      contract: ProjectContract | null;
    }>(`/projects/${projectId}/deal/propose`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  counter: (
    projectId: string,
    body: { proposedBudget: number; message?: string }
  ) =>
    apiFetch<{
      proposal: BudgetProposal;
      contract: ProjectContract | null;
    }>(`/projects/${projectId}/deal/counter`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  confirm: (projectId: string) =>
    apiFetch<{
      proposal: BudgetProposal;
      contract: ProjectContract | null;
    }>(`/projects/${projectId}/deal/confirm`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  holdFunds: (projectId: string) =>
    apiFetch<{ contract: ProjectContract }>(`/projects/${projectId}/deal/hold`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  releaseFunds: (projectId: string) =>
    apiFetch<{ contract: ProjectContract }>(`/projects/${projectId}/deal/release`, {
      method: "POST",
      body: JSON.stringify({}),
    }),
};
