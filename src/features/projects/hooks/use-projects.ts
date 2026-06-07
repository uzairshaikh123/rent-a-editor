"use client";

import { contractQueryKeys } from "@/features/contracts/constants/query-keys";
import { projectsApi } from "@/features/projects/api/projects.api";
import type { CreateProjectInput, ListProjectsParams } from "@/features/projects/api/projects.api";
import { projectsQueryKeys } from "@/features/projects/constants/query-keys";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProjectsQuery(params: ListProjectsParams = {}) {
  return useQuery({
    queryKey: projectsQueryKeys.list(params),
    queryFn: async () => {
      const { projects } = await projectsApi.list(params);
      return projects;
    },
  });
}

export function useProjectQuery(id: string, enabled = true) {
  return useQuery({
    queryKey: projectsQueryKeys.detail(id),
    queryFn: async () => {
      const { project } = await projectsApi.getById(id);
      return project;
    },
    enabled: enabled && !!id,
  });
}

export function useCreateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateProjectInput) => projectsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
    },
  });
}

export function useUpdateProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      ...input
    }: {
      id: string;
      status?: import("@/types").ProjectStatus;
      assignedEditorId?: string;
    }) => projectsApi.update(id, input),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
      queryClient.setQueryData(projectsQueryKeys.detail(data.project.id), data.project);
    },
  });
}

export function useDeleteProjectMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => projectsApi.delete(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: projectsQueryKeys.all });
      queryClient.removeQueries({ queryKey: contractQueryKeys.deal(id) });
    },
  });
}
