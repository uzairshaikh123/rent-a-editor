export const editorQueryKeys = {
  all: ["editor"] as const,
  onboarding: () => [...editorQueryKeys.all, "onboarding"] as const,
};
