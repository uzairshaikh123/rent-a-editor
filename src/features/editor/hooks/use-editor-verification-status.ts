"use client";

import { useEditorOnboardingQuery } from "@/features/editor/hooks/use-editor-onboarding";
import type { VerificationStatus } from "@/types";

export const LOCKED_UNTIL_VERIFIED_ROUTES = [
  "/editor/projects",
  "/editor/deliveries",
  "/editor/payouts",
  "/editor/chat",
] as const;

export function isEditorVerified(status?: VerificationStatus): boolean {
  return status === "approved";
}

export function useEditorVerificationStatus() {
  const { data, isLoading, isError } = useEditorOnboardingQuery();

  const status = data?.verification?.status;
  const verified = isEditorVerified(status);

  return {
    status,
    verified,
    isLocked: !verified && !isLoading,
    isLoading,
    isError,
    verification: data?.verification,
    portfolioItems: data?.portfolioItems ?? [],
  };
}

export function routeRequiresVerification(href: string): boolean {
  return LOCKED_UNTIL_VERIFIED_ROUTES.some(
    (route) => href === route || href.startsWith(`${route}/`)
  );
}
