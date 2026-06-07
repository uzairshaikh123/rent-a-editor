import { apiFetch } from "@/lib/api/client";
import type {
  AuthSessionResponse,
  AuthUser,
  GoogleOAuthInput,
  LoginInput,
  RegisterInput,
} from "@/features/auth/types/auth.types";

export const authApi = {
  register: (input: RegisterInput) =>
    apiFetch<AuthSessionResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(input),
      auth: false,
    }),

  login: (input: LoginInput) =>
    apiFetch<AuthSessionResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(input),
      auth: false,
    }),

  googleOAuth: (input: GoogleOAuthInput) =>
    apiFetch<AuthSessionResponse>("/auth/oauth/google", {
      method: "POST",
      body: JSON.stringify(input),
      auth: false,
    }),

  me: () => apiFetch<{ user: AuthUser }>("/auth/me"),

  refresh: () =>
    apiFetch<AuthSessionResponse>("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({}),
      auth: false,
    }),

  logout: () =>
    apiFetch<{ loggedOut: boolean }>("/auth/logout", {
      method: "POST",
      body: JSON.stringify({}),
      auth: false,
    }),

  logoutAll: () =>
    apiFetch<{ loggedOut: boolean }>("/auth/logout-all", {
      method: "POST",
    }),
};
