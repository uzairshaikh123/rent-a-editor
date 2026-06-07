import { apiFetch } from "@/lib/api/client";

/** Legacy helpers — prefer feature-specific API modules for new code */
export const api = {
  health: () => apiFetch<{ status: string; database: string }>("/health", { auth: false }),

  editors: (params?: { niche?: string; featured?: boolean }) => {
    const q = new URLSearchParams();
    if (params?.niche) q.set("niche", params.niche);
    if (params?.featured !== undefined) q.set("featured", String(params.featured));
    const query = q.toString();
    return apiFetch<{ editors: unknown[]; total: number }>(
      `/editors${query ? `?${query}` : ""}`,
      { auth: false }
    );
  },

  joinWaitlist: (email: string, role: "creator" | "editor") =>
    apiFetch<{ totalOnWaitlist: number }>("/waitlist", {
      method: "POST",
      body: JSON.stringify({ email, role }),
      auth: false,
    }),
};
