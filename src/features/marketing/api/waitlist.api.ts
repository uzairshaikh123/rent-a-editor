import { apiFetch } from "@/lib/api/client";

export type WaitlistRole = "creator" | "editor";

export interface JoinWaitlistResponse {
  id: string;
  email: string;
  role: string;
  joinedAt: string;
  totalOnWaitlist: number;
}

export const waitlistApi = {
  join: (email: string, role: WaitlistRole) =>
    apiFetch<JoinWaitlistResponse>("/waitlist", {
      method: "POST",
      body: JSON.stringify({ email, role }),
      auth: false,
    }),

  count: () => apiFetch<{ count: number }>("/waitlist/count", { auth: false }),
};
