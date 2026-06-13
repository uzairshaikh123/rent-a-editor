"use client";

import { useEffect, useState } from "react";

function readAuthQueryParams() {
  if (typeof window === "undefined") {
    return { redirect: null as string | null, oauthError: null as string | null };
  }

  const params = new URLSearchParams(window.location.search);
  const oauthErrorRaw = params.get("oauth_error");
  const redirect = params.get("redirect");

  let oauthError: string | null = null;
  if (oauthErrorRaw) {
    try {
      oauthError = decodeURIComponent(oauthErrorRaw.replace(/\+/g, " "));
    } catch {
      oauthError = oauthErrorRaw;
    }

    params.delete("oauth_error");
    const nextSearch = params.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }

  return { redirect, oauthError };
}

/** Reads login/signup query params without useSearchParams (avoids Suspense blank fallback). */
export function useAuthQueryParams() {
  const [redirect, setRedirect] = useState<string | null>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);

  useEffect(() => {
    const { redirect: nextRedirect, oauthError: nextOauthError } = readAuthQueryParams();
    setRedirect(nextRedirect);
    setOauthError(nextOauthError);
  }, []);

  return { redirect, oauthError };
}
