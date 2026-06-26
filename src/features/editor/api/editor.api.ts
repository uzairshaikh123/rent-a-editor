import { apiFetch } from "@/lib/api/client";
import type { EditorProfile, VerificationData } from "@/types";

export interface EditorOnboardingData extends EditorProfile {
  name: string;
  avatar: string;
  verification: VerificationData & { skillTestLink?: string };
}

export const editorApi = {
  getOnboarding: () => apiFetch<EditorOnboardingData>("/editor/onboarding"),

  updateProfile: (input: {
    bio?: string;
    niches?: string[];
    youtubeUrl?: string;
    instagramUrl?: string;
  }) =>
    apiFetch<EditorOnboardingData>("/editor/profile", {
      method: "PATCH",
      body: JSON.stringify(input),
    }),

  addPortfolioItem: (input: {
    title: string;
    type?: "video" | "link";
    url: string;
    thumbnail?: string;
  }) =>
    apiFetch<EditorOnboardingData>("/editor/portfolio", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  removePortfolioItem: (id: string) =>
    apiFetch<EditorOnboardingData>(`/editor/portfolio/${id}`, {
      method: "DELETE",
    }),

  syncPortfolioBatch: (items: { id?: string; title: string; url: string }[]) =>
    apiFetch<EditorOnboardingData>("/editor/portfolio/batch", {
      method: "PUT",
      body: JSON.stringify({ items }),
    }),

  updateVerification: (input: {
    step?: number;
    basicDetails?: VerificationData["basicDetails"];
    niches?: string[];
    portfolioUploaded?: boolean;
    portfolioLinks?: { title: string; url: string }[];
    skillTestLink?: string;
  }) =>
    apiFetch<EditorOnboardingData>("/editor/verification", {
      method: "PATCH",
      body: JSON.stringify(input),
    }),

  submitVerification: (skillTestLink: string) =>
    apiFetch<EditorOnboardingData>("/editor/verification/submit", {
      method: "POST",
      body: JSON.stringify({ skillTestLink }),
    }),
};
