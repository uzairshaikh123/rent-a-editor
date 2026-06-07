import { apiFetch } from "@/lib/api/client";
import type { Project, ProjectStatus } from "@/types";

export interface CreateProjectInput {
  title: string;
  description: string;
  budget: number;
  deadline: string;
  editingStyle: string;
  platform: string;
  niche: string;
  videoCount?: number;
  revisionsAllowed?: number;
  aspectRatio?: string;
  clipDuration?: string;
  rawFootageDuration?: string;
  deliverables?: string[];
  referenceLinks?: string;
  footageLink?: string;
  musicPreference?: string;
  subtitleStyle?: string;
  brandGuidelines?: string;
  colorGrade?: string;
  hooksRequired?: boolean;
  ctaText?: string;
}

export interface ListProjectsParams {
  status?: ProjectStatus;
  mine?: boolean;
  marketplace?: boolean;
}

export const projectsApi = {
  list: (params: ListProjectsParams = {}) => {
    const search = new URLSearchParams();
    if (params.status) search.set("status", params.status);
    if (params.mine) search.set("mine", "true");
    if (params.marketplace) search.set("marketplace", "true");
    const qs = search.toString();
    return apiFetch<{ projects: Project[] }>(`/projects${qs ? `?${qs}` : ""}`);
  },

  getById: (id: string) => apiFetch<{ project: Project }>(`/projects/${id}`),

  create: (input: CreateProjectInput) =>
    apiFetch<{ project: Project }>("/projects", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  update: (id: string, input: { status?: ProjectStatus; assignedEditorId?: string }) =>
    apiFetch<{ project: Project }>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    }),

  delete: (id: string) =>
    apiFetch<{ deleted: boolean; id: string }>(`/projects/${id}`, {
      method: "DELETE",
    }),
};
