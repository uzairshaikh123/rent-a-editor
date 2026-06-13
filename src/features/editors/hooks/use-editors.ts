"use client";

import { editorsApi, favoritesApi } from "@/features/editors/api/editors.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const editorsQueryKeys = {
  all: ["editors"] as const,
  list: (filters?: { niche?: string; featured?: boolean }) =>
    [...editorsQueryKeys.all, "list", filters] as const,
  detail: (id: string) => [...editorsQueryKeys.all, id] as const,
  favorites: ["favorites"] as const,
};

export function useEditorsQuery(filters?: { niche?: string; featured?: boolean }) {
  return useQuery({
    queryKey: editorsQueryKeys.list(filters),
    queryFn: async () => {
      const data = await editorsApi.list(filters);
      return data.editors;
    },
  });
}

export function useEditorQuery(id: string) {
  return useQuery({
    queryKey: editorsQueryKeys.detail(id),
    queryFn: () => editorsApi.getById(id),
    enabled: !!id,
  });
}

export function useFavoritesQuery() {
  return useQuery({
    queryKey: editorsQueryKeys.favorites,
    queryFn: async () => {
      const data = await favoritesApi.list();
      return data.editorIds;
    },
  });
}

export function useToggleFavoriteMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (editorId: string) => favoritesApi.toggle(editorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: editorsQueryKeys.favorites });
    },
  });
}
