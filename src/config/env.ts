/**
 * Frontend environment — single source of truth.
 * Set NEXT_PUBLIC_API_URL in `.env.local` (see `.env.local.example`).
 *
 * Access NEXT_PUBLIC_* inline so Next.js inlines the value in client bundles.
 */
const rawApiUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

function normalizeBaseUrl(url: string) {
  return url.replace(/\/$/, "");
}

const rawGoogleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

export const env = {
  apiBaseUrl: normalizeBaseUrl(rawApiUrl),
  googleClientId: rawGoogleClientId.trim() || undefined,
} as const;
