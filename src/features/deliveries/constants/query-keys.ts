export const deliveriesQueryKeys = {
  all: ["deliveries"] as const,
  byProject: (projectId: string) =>
    [...deliveriesQueryKeys.all, "project", projectId] as const,
};
