"use client";

import { authApi } from "@/features/auth/api/auth.api";
import { useCallback, useEffect, useState } from "react";

const CACHE_KEY = "rentaeditor:google-oauth-config";
const FETCH_TIMEOUT_MS = 8000;

export type GoogleOAuthConfig = {
  googleEnabled: boolean;
  setupHint?: string | null;
};

function readCachedConfig(): GoogleOAuthConfig | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GoogleOAuthConfig;
    if (typeof parsed.googleEnabled !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedConfig(config: GoogleOAuthConfig) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(config));
  } catch {
    /* quota / private mode */
  }
}

async function fetchGoogleOAuthConfig(): Promise<GoogleOAuthConfig> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const data = await authApi.googleOAuthConfig({ signal: controller.signal });
    return {
      googleEnabled: data.googleEnabled,
      setupHint: data.setupHint ?? null,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function useGoogleOAuthConfig() {
  const [config, setConfig] = useState<GoogleOAuthConfig | null>(() => readCachedConfig());
  const [loading, setLoading] = useState(() => readCachedConfig() === null);

  const loadConfig = useCallback(async (options?: { background?: boolean }) => {
    const background = options?.background ?? false;
    if (!background && !readCachedConfig()) {
      setLoading(true);
    }

    try {
      const next = await fetchGoogleOAuthConfig();
      writeCachedConfig(next);
      setConfig(next);
    } catch {
      setConfig((prev) => prev ?? { googleEnabled: false, setupHint: null });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadConfig({ background: readCachedConfig() !== null });
  }, [loadConfig]);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      const cached = readCachedConfig();
      if (cached) {
        setConfig(cached);
        setLoading(false);
      }
      void loadConfig({ background: true });
    };

    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [loadConfig]);

  return {
    googleEnabled: config?.googleEnabled ?? false,
    setupHint: config?.setupHint ?? null,
    /** True only on first load when no cached config exists yet */
    loading: loading && config === null,
    refresh: loadConfig,
  };
}
