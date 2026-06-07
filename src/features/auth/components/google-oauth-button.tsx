"use client";

import { useGoogleOAuthMutation } from "@/features/auth/hooks/use-auth-mutations";
import { env } from "@/config/env";
import { cn } from "@/lib/utils/cn";
import type { UserRole } from "@/types";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./google-oauth-button.module.scss";

interface GoogleOAuthButtonProps {
  mode: "login" | "signup";
  role: UserRole;
  onSuccess: (user: import("@/types").User) => void;
  onError?: (message: string) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: { theme?: string; size?: string; width?: number; text?: string }
          ) => void;
        };
      };
    };
  }
}

export function GoogleOAuthButton({
  mode,
  role,
  onSuccess,
  onError,
  disabled,
}: GoogleOAuthButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const oauthMutation = useGoogleOAuthMutation();
  const [scriptReady, setScriptReady] = useState(false);
  const useRealGoogle = Boolean(env.googleClientId);

  const runOAuth = useCallback(
    async (credential: string) => {
      try {
        const data = await oauthMutation.mutateAsync({
          credential,
          intent: mode,
          role: role === "admin" ? "creator" : role,
        });
        onSuccess(data.user);
      } catch (error) {
        onError?.(error instanceof Error ? error.message : "Google sign-in failed");
      }
    },
    [mode, oauthMutation, onError, onSuccess, role]
  );

  useEffect(() => {
    if (!useRealGoogle || !scriptReady || !containerRef.current || !env.googleClientId) {
      return;
    }

    window.google?.accounts.id.initialize({
      client_id: env.googleClientId,
      callback: (response) => {
        void runOAuth(response.credential);
      },
    });

    containerRef.current.innerHTML = "";
    window.google?.accounts.id.renderButton(containerRef.current, {
      theme: "outline",
      size: "large",
      width: 320,
      text: mode === "signup" ? "signup_with" : "signin_with",
    });
  }, [useRealGoogle, scriptReady, mode, runOAuth]);

  const handleDemoGoogle = () => {
    const defaultEmail = role === "editor" ? "aarav@editzy.app" : "creator@editzy.app";
    const email =
      window.prompt("Demo Google email", defaultEmail)?.trim() || defaultEmail;
    const name = email.split("@")[0];
    void runOAuth(`mock:${email}:${name}`);
  };

  const busy = disabled || oauthMutation.isPending;

  return (
    <div className={styles.root}>
      {useRealGoogle && (
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
        />
      )}

      {useRealGoogle ? (
        <div
          ref={containerRef}
          className={cn(styles.googleContainer, busy && styles.googleContainerBusy)}
        />
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={handleDemoGoogle}
          className={styles.demoButton}
        >
          <GoogleIcon />
          {busy
            ? "Connecting…"
            : mode === "signup"
              ? "Sign up with Google (demo)"
              : "Sign in with Google (demo)"}
        </button>
      )}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#EA4335"
        d="M12 11.2v3.6h5.1c-.2 1.2-1.6 3.6-5.1 3.6-3.1 0-5.6-2.5-5.6-5.6S8.9 7.2 12 7.2c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.5 4.8 14.4 4 12 4 7.6 4 4 7.6 4 12s3.6 8 8 8c4.6 0 7.7-3.2 7.7-7.8 0-.5 0-.9-.1-1.2H12z"
      />
      <path
        fill="#34A853"
        d="M4 12c0-1.5.4-2.9 1.1-4.1l3 2.3C7.8 11.4 9.8 12 12 12c.7 0 1.4-.1 2-.4l3 2.3C15.8 16.5 14 18 12 18c-3.1 0-5.6-2.5-5.6-5.6z"
      />
      <path fill="#4A90E2" d="M12 4c2.2 0 4.2.8 5.7 2.1l-2.7 2.6C13.9 8 13 7.6 12 7.6 9.8 7.6 8 9.4 7.4 11.4L4.4 9.1C5.8 6.2 8.7 4 12 4z" />
      <path fill="#FBBC05" d="M19.7 12c0 .5-.1 1-.2 1.4H12v-3.6h4.3c.2.7.3 1.5.3 2.2 0 .7-.1 1.3-.3 1.8l3.5 2.7C20.8 15.2 21.5 13.7 21.5 12h-1.8z" />
    </svg>
  );
}
