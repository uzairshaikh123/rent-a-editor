export const contractQueryKeys = {
  all: ["contracts"] as const,
  deal: (projectId: string) => [...contractQueryKeys.all, "deal", projectId] as const,
};
