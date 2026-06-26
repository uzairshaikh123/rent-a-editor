export const adminQueryKeys = {
  all: ["admin"] as const,
  stats: () => [...adminQueryKeys.all, "stats"] as const,
  users: (params: Record<string, unknown>) =>
    [...adminQueryKeys.all, "users", params] as const,
  disputes: (status?: string) =>
    [...adminQueryKeys.all, "disputes", status ?? "all"] as const,
  projects: () => [...adminQueryKeys.all, "projects"] as const,
  moderation: () => [...adminQueryKeys.all, "moderation"] as const,
  verifications: (status?: string) =>
    [...adminQueryKeys.all, "verifications", status ?? "all"] as const,
  verification: (id: string) =>
    [...adminQueryKeys.all, "verification", id] as const,
};
