"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { useLoginMutation } from "@/features/auth/hooks/use-auth-mutations";
import { clearAuthSession } from "@/features/auth/services/auth-session";
import { getAuthDestination } from "@/features/auth/utils/get-auth-destination";
import { ApiError } from "@/lib/api/client";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Shield } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./admin-login.module.scss";

const PURPLE = "#a855f7";
const isDev = process.env.NODE_ENV === "development";

export function AdminLogin() {
  const router = useRouter();
  const loginMutation = useLoginMutation();
  const [email, setEmail] = useState(isDev ? "admin@rentaeditor.app" : "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);

  const errorMessage =
    roleError ||
    (loginMutation.error instanceof ApiError
      ? loginMutation.error.message
      : loginMutation.error
        ? "Sign in failed. Check API and credentials."
        : null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setRoleError(null);
    try {
      const data = await loginMutation.mutateAsync({
        email: email.trim(),
        password,
      });
      if (data.user.role !== "admin") {
        clearAuthSession();
        loginMutation.reset();
        setRoleError("This account is not an admin.");
        return;
      }
      router.push(getAuthDestination(data.user, "/admin/overview"));
    } catch {
      /* shown via errorMessage */
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.leftPanel} style={{ background: PURPLE }}>
        <div className={styles.brandRow}>
          <BrandLogo variant="auth" href="/" showWordmark showTagline />
          <span className={styles.adminBadge}>Admin</span>
        </div>
        <div>
          <h1 className={styles.leftTitle}>
            Internal operations cockpit for Rent a Editor.
          </h1>
          <p className={styles.leftDesc}>
            Moderation, verification, disputes, and growth metrics in one place.
          </p>
        </div>
        <p className={styles.leftFooter}>© Rent a Editor · Admin only</p>
      </div>

      <div className={styles.rightPanel}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className={styles.formWrapper}
        >
          <div className={styles.mobileBrand}>
            <BrandLogo variant="sidebar" href="/" subtitle="Admin" />
          </div>

          <div className={styles.shieldIcon}>
            <Shield size={24} />
          </div>

          <h2 className={styles.title}>Admin sign in</h2>
          <p className={styles.subtitle}>
            Authorized administrators only. Credentials are managed on the server.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div>
              <label className={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label className={styles.label}>Password</label>
              <div className={styles.passwordWrap}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={styles.input}
                  autoComplete="current-password"
                  required
                />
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
              </div>
            </div>

            {errorMessage && <p className={styles.error}>{errorMessage}</p>}

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className={styles.submitBtn}
              style={{ background: PURPLE }}
            >
              {loginMutation.isPending ? "Signing in…" : "Enter dashboard"}
              <ArrowRight size={18} />
            </button>
          </form>

          <Link href="/" className={styles.backLink}>
            ← Back to site
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
