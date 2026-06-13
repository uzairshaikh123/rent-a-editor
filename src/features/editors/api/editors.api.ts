import { apiFetch } from "@/lib/api/client";
import type { MarketplaceEditor } from "@/lib/mock/editors";

export const editorsApi = {
  list: (params?: { niche?: string; featured?: boolean; limit?: number }) => {
    const search = new URLSearchParams();
    if (params?.niche) search.set("niche", params.niche);
    if (params?.featured) search.set("featured", "true");
    if (params?.limit) search.set("limit", String(params.limit));
    const qs = search.toString();
    return apiFetch<{ editors: MarketplaceEditor[]; total: number }>(
      `/editors${qs ? `?${qs}` : ""}`,
      { auth: false }
    );
  },

  getById: (id: string) =>
    apiFetch<MarketplaceEditor>(`/editors/${id}`, { auth: false }),
};

export const favoritesApi = {
  list: () => apiFetch<{ editorIds: string[] }>("/favorites"),

  toggle: (editorId: string) =>
    apiFetch<{ editorIds: string[] }>(`/favorites/${editorId}/toggle`, {
      method: "POST",
      body: JSON.stringify({}),
    }).then((d) => d.editorIds),
};
