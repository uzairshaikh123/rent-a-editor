import { apiFetch } from "@/lib/api/client";
import type { User } from "@/types";

export interface UpdateProfileInput {
  name?: string;
  phone?: string | null;
  photoUrl?: string | null;
  linkedinUrl?: string | null;
  xUrl?: string | null;
  instagramUrl?: string | null;
}

export const profileApi = {
  getMe: () => apiFetch<{ profile: User }>("/profile/me"),

  updateMe: (input: UpdateProfileInput) =>
    apiFetch<{ profile: User }>("/profile/me", {
      method: "PATCH",
      body: JSON.stringify(input),
    }),
};
