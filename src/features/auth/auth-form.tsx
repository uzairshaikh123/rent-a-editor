"use client";

import { GoogleOAuthButton } from "@/features/auth/components/google-oauth-button";
import { authQueryKeys } from "@/features/auth/constants/query-keys";
import { useLoginMutation, useRegisterMutation } from "@/features/auth/hooks/use-auth-mutations";
import { persistAuthUser } from "@/features/auth/services/auth-session";
import { getAuthDestination } from "@/features/auth/utils/get-auth-destination";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import type { User as AuthUser, UserRole } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import styles from "./auth-form.module.scss";

const PURPLE = "#a855f7";

interface AuthFormProps {
  mode: "login" | "signup";
}

function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className={styles.logoLink}>
      <span
        className={styles.logoIcon}
        style={{ background: PURPLE }}
      >
        <Sparkles size={18} strokeWidth={2} />
      </span>
      <span
        className={cn(
          styles.logoText,
          onDark ? styles.logoTextDark : styles.logoTextLight
        )}
      >
        RentaEditor
      </span>
    </Link>
  );
}

function AuthField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  compact,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  compact?: boolean;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div>
      <label
        className={cn(
          styles.fieldLabel,
          compact ? styles.fieldLabelCompact : styles.fieldLabelDefault
        )}
      >
        {label}
      </label>
      <div className={styles.fieldInputWrap}>
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            styles.fieldInput,
            compact ? styles.fieldInputCompact : styles.fieldInputDefault,
            isPassword && styles.fieldInputWithToggle
          )}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className={styles.passwordToggle}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? (
              <EyeOff size={18} strokeWidth={1.75} />
            ) : (
              <Eye size={18} strokeWidth={1.75} />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function RoleCard({
  label,
  sub,
  icon: Icon,
  selected,
  onSelect,
  compact,
}: {
  label: string;
  sub: string;
  icon: typeof User;
  selected: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        styles.roleCard,
        compact ? styles.roleCardCompact : styles.roleCardDefault,
        selected ? styles.roleCardSelected : styles.roleCardUnselected
      )}
    >
      {selected && (
        <span
          className={styles.roleCheck}
          style={{ background: PURPLE }}
        >
          <Check className={styles.roleCheckIconCompact} strokeWidth={3} />
        </span>
      )}
      <Icon
        size={compact ? 18 : 22}
        className={cn(
          styles.roleIcon,
          compact ? styles.roleIconCompact : styles.roleIconDefault
        )}
        strokeWidth={1.5}
      />
      <span className={cn(styles.roleLabel, compact && styles.roleLabelCompact)}>
        {label}
      </span>
      <span className={styles.roleSub}>{sub}</span>
    </button>
  );
}

function formatAuthError(error: unknown, mode: AuthFormProps["mode"]) {
  if (error instanceof ApiError) {
    if (error.status === 404) {
      return mode === "signup"
        ? "Sign-up service is unavailable. Check that the API is running on port 4000."
        : "Sign-in service is unavailable. Check that the API is running on port 4000.";
    }
    if (error.status >= 500) {
      return "Server error. Start the API with npm run server:dev, or try again shortly.";
    }
    return error.message;
  }
  if (error instanceof ApiError && error.code === "NETWORK_ERROR") {
    return error.message;
  }
  return mode === "signup"
    ? "Registration failed. Please try again."
    : "Sign in failed. Please try again.";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");
  const initialRole: UserRole = redirectParam?.includes("editor")
    ? "editor"
    : "creator";
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const isPending = loginMutation.isPending || registerMutation.isPending;
  const mutationError = mode === "signup" ? registerMutation.error : loginMutation.error;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>(
    mode === "signup" ? "creator" : initialRole
  );
  const [oauthError, setOauthError] = useState<string | null>(null);
  const errorMessage =
    oauthError ?? (mutationError ? formatAuthError(mutationError, mode) : null);

  const finishAuth = (user: AuthUser) => {
    persistAuthUser(user);
    queryClient.setQueryData(authQueryKeys.me(), user);
    router.push(getAuthDestination(user, redirectParam));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    try {
      const data =
        mode === "signup"
          ? await registerMutation.mutateAsync({
              name: name.trim() || email.split("@")[0],
              email: email.trim(),
              password,
              role: role === "editor" ? "editor" : "creator",
            })
          : await loginMutation.mutateAsync({
              email: email.trim(),
              password,
            });

      finishAuth(data.user);
    } catch {
      /* error surfaced via mutation state */
    }
  };

  if (mode === "signup") {
    return (
      <div className={styles.signupPage}>
        <div
          className={styles.signupMarketingCol}
          style={{ background: PURPLE }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className={styles.signupMarketingText}
          >
            Join the creator economy&apos;s most-loved editing marketplace.
          </motion.p>
        </div>

        <div className={styles.signupFormCol}>
          <div className={styles.signupFormInner}>
            <div className={styles.signupLogo}>
              <Logo />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              className={styles.signupContent}
            >
            <h1 className={styles.signupTitle}>
              Create your account
            </h1>
            <p className={styles.signupSubtitle}>
              It&apos;s free. No credit card.
            </p>

            <div className={styles.roleRow}>
              <RoleCard
                label="Creator"
                sub="Hire editors"
                icon={User}
                selected={role === "creator"}
                onSelect={() => setRole("creator")}
                compact
              />
              <RoleCard
                label="Editor"
                sub="Get hired"
                icon={Video}
                selected={role === "editor"}
                onSelect={() => setRole("editor")}
                compact
              />
            </div>

            <div className={styles.oauthSection}>
              <GoogleOAuthButton
                mode="signup"
                role={role}
                disabled={isPending}
                onSuccess={finishAuth}
                onError={setOauthError}
              />
              <div className={styles.divider}>
                <div className={styles.dividerLine} />
                <span className={styles.dividerText}>or with email</span>
                <div className={styles.dividerLine} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.signupForm}>
              <AuthField
                label="Full name"
                placeholder="Aanya Sharma"
                value={name}
                onChange={setName}
                compact
              />
              <AuthField
                label="Email"
                type="email"
                placeholder="you@rentaeditor.app"
                value={email}
                onChange={setEmail}
                compact
              />
              <AuthField
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={setPassword}
                compact
              />

              {errorMessage && (
                <p className={styles.error}>
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className={styles.submitBtn}
                style={{ background: PURPLE }}
              >
                {isPending ? "Creating account…" : "Create account"}
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>
            </form>

            <p className={styles.signupFooter}>
              Already have an account?{" "}
              <Link
                href="/login"
                className={styles.signupFooterLink}
              >
                Sign in
              </Link>
            </p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.loginPage}>
      <div
        className={styles.loginLeftCol}
        style={{ background: PURPLE }}
      >
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Logo onDark />
          <h1 className={styles.loginTitle}>
            Welcome back to the creator side of editing.
          </h1>
          <p className={styles.loginDesc}>
            Pick up where you left off — your projects, chats and editors are
            waiting.
          </p>
        </motion.div>
        <p className={styles.loginLeftFooter}>© RentaEditor</p>
      </div>

      <div className={styles.loginRightCol}>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className={styles.loginFormInner}
        >
          <h1 className={styles.loginFormTitle}>
            Sign in
          </h1>
          <p className={styles.loginFormDesc}>
            Sign in with the email and password you used when registering.
          </p>

          <div className={styles.loginRoleRow}>
            <RoleCard
              label="Creator"
              sub="Hire editors"
              icon={User}
              selected={role === "creator"}
              onSelect={() => setRole("creator")}
              compact
            />
            <RoleCard
              label="Editor"
              sub="Get hired"
              icon={Video}
              selected={role === "editor"}
              onSelect={() => setRole("editor")}
              compact
            />
          </div>

          <div className={styles.loginOauthSection}>
            <GoogleOAuthButton
              mode="login"
              role={role}
              disabled={isPending}
              onSuccess={finishAuth}
              onError={setOauthError}
            />
            <div className={styles.loginDivider}>
              <div className={styles.dividerLine} />
              <span className={styles.dividerText}>or with email</span>
              <div className={styles.dividerLine} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.loginForm}>
            <AuthField
              label="Email"
              type="email"
              placeholder="you@rentaeditor.app"
              value={email}
              onChange={setEmail}
            />
            <AuthField
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
            />

            {errorMessage && (
              <p className={styles.error}>
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className={styles.loginSubmitBtn}
              style={{
                background: `linear-gradient(90deg, #9333ea 0%, ${PURPLE} 50%, #c084fc 100%)`,
              }}
            >
              {isPending ? "Signing in…" : "Continue"}
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          </form>

          <p className={styles.loginSignupPrompt}>
            New here?{" "}
            <Link href="/signup" className={styles.loginFooterLink}>
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
