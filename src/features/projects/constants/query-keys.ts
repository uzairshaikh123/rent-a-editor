import type { ListProjectsParams } from "@/features/projects/api/projects.api";

export const projectsQueryKeys = {
  all: ["projects"] as const,
  list: (filters: ListProjectsParams = {}) =>
    [...projectsQueryKeys.all, "list", filters] as const,
  detail: (id: string) => [...projectsQueryKeys.all, "detail", id] as const,
};
