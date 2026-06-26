import { env } from "@/config/env";
import type { ApiResponse } from "@/lib/api/types";
import { clearAuthSession, isSessionRevoked, persistAuthUser } from "@/features/auth/services/auth-session";
import type { AuthSessionResponse } from "@/features/auth/types/auth.types";

/** @deprecated import `env.apiBaseUrl` from `@/config/env` */
export const API_BASE = env.apiBaseUrl;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const NO_REFRESH_ON_401 = new Set([
  "/auth/login",
  "/auth/register",
  "/auth/oauth/google",
  "/auth/refresh",
  "/auth/logout",
  "/auth/logout-all",
]);

function shouldRefreshOn401(path: string): boolean {
  return !NO_REFRESH_ON_401.has(path);
}

let refreshPromise: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetch(`${env.apiBaseUrl}/auth/refresh`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        const json = (await res.json().catch(() => ({}))) as ApiResponse<AuthSessionResponse>;
        if (res.ok && json.data?.user) {
          if (isSessionRevoked()) return false;
          persistAuthUser(json.data.user);
          return true;
        }
        return res.ok;
      } catch {
        return false;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  return refreshPromise;
}

/** Silently renew the access token using the httpOnly refresh cookie. */
export async function refreshAccessToken(): Promise<boolean> {
  return refreshSession();
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { auth?: boolean; retry?: boolean } = {}
): Promise<T> {
  const { auth = true, retry = true, headers: initHeaders, ...rest } = options;

  const headers = new Headers(initHeaders);
  if (!headers.has("Content-Type") && rest.body) {
    headers.set("Content-Type", "application/json");
  }

  let res: Response;
  try {
    res = await fetch(`${env.apiBaseUrl}${path}`, {
      ...rest,
      headers,
      credentials: "include",
    });
  } catch {
    throw new ApiError(
      `Cannot reach API at ${env.apiBaseUrl}. Start the backend with npm run server:dev.`,
      0,
      "NETWORK_ERROR"
    );
  }

  const json = (await res.json().catch(() => ({}))) as ApiResponse<T> & {
    error?: { message?: string; code?: string };
  };

  if (res.status === 429) {
    const message = json?.error?.message ?? "Too many requests. Try again later.";
    throw new ApiError(message, res.status, json?.error?.code);
  }

  if (res.status === 401 && auth && retry && shouldRefreshOn401(path)) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return apiFetch<T>(path, { ...options, auth, retry: false });
    }
    clearAuthSession();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("auth:logout"));
    }
  }

  if (!res.ok) {
    const message = json?.error?.message ?? res.statusText ?? "Request failed";
    throw new ApiError(message, res.status, json?.error?.code);
  }

  return json.data as T;
}
