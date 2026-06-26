/**
 * Frontend environment — public values only.
 *
 * Secrets (JWT, Google client secret, PayU salt, DB URL, admin password)
 * belong in rent-a-editor-server/.env only.
 *
 * Local dev: set NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
 * Production (optional proxy): set API_BACKEND_URL on the Next server and
 * NEXT_PUBLIC_API_URL=/api/v1 so the backend origin never ships to the browser.
 */
function normalizeBaseUrl(url: string) {
  return url.replace(/\/$/, "");
}

function resolveApiBaseUrl() {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return normalizeBaseUrl(configured);

  if (process.env.NODE_ENV === "production") {
    return "/api/v1";
  }

  return "http://localhost:4000/api/v1";
}

/** Browser-safe WebSocket URL for chat (supports relative API base). */
export function resolveWsChatUrl(apiBaseUrl: string) {
  const normalized = normalizeBaseUrl(apiBaseUrl);

  if (normalized.startsWith("/")) {
    if (typeof window !== "undefined") {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      return `${protocol}//${window.location.host}${normalized}/ws/chat`;
    }
    const backend =
      process.env.API_BACKEND_URL?.trim() ?? "http://localhost:4000/api/v1";
    const wsBackend = normalizeBaseUrl(backend).replace(/^http/i, "ws");
    return `${wsBackend}/ws/chat`;
  }

  const wsBase = normalized.replace(/^http/i, "ws");
  return `${wsBase}/ws/chat`;
}

const apiBaseUrl = resolveApiBaseUrl();

export const env = {
  apiBaseUrl,
  get wsChatUrl() {
    return resolveWsChatUrl(apiBaseUrl);
  },
} as const;
