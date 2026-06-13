"use client";

import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { waitlistApi } from "@/features/marketing/api/waitlist.api";
import {
  DISPOSABLE_EMAIL_MESSAGE,
  formatWaitlistError,
  isDisposableEmail,
} from "@/features/marketing/utils/waitlist-validation";
import { ApiError } from "@/lib/api/client";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./landing-waitlist.module.scss";

const DISPLAY_BASELINE = 2847;

export function LandingWaitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"creator" | "editor">("creator");
  const [submitted, setSubmitted] = useState(false);
  const [submittedRole, setSubmittedRole] = useState<"creator" | "editor">("creator");
  const [count, setCount] = useState(DISPLAY_BASELINE);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    waitlistApi
      .count()
      .then((data) => setCount(DISPLAY_BASELINE + data.count))
      .catch(() => setCount(DISPLAY_BASELINE));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || submitting) return;

    if (isDisposableEmail(trimmed)) {
      setError(DISPOSABLE_EMAIL_MESSAGE);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const result = await waitlistApi.join(trimmed, role);
      setCount(DISPLAY_BASELINE + result.totalOnWaitlist);
      setSubmittedRole(result.role as "creator" | "editor");
      setSubmitted(true);
      setEmail("");
    } catch (err) {
      setError(formatWaitlistError(err instanceof ApiError ? err : err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="waitlist" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.glowLeft} />
          <div className={styles.glowRight} />

          <div className={styles.grid}>
            <div>
              <span className={styles.badge}>
                <Sparkles size={12} />
                Waitlist
              </span>
              <h2 className={styles.title}>
                Be first to access{" "}
                <span className={styles.gradientTitle}>
                  RentaEditor
                </span>
              </h2>
              <p className={styles.description}>
                Join the waitlist for early access, founder pricing, and priority matching.
                Already have an account?{" "}
                <Link href="/login" className={styles.signInLink}>
                  Sign in here
                </Link>
                .
              </p>
              <p className={styles.countText}>
                <span className={styles.countValue}>
                  <CountUp end={count} format suffix="+" duration={2} />
                </span>{" "}
                creators & editors already on the list
              </p>
            </div>

            <div>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={styles.successCard}
                >
                  <div className={styles.successIcon}>
                    <Check size={28} className={styles.successIconSvg} />
                  </div>
                  <h3 className={styles.successTitle}>You&apos;re on the list!</h3>
                  <p className={styles.successDesc}>
                    We&apos;ll notify you when RentaEditor opens for{" "}
                    {submittedRole === "editor" ? "editors" : "creators"} in your region.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className={styles.resetBtn}
                  >
                    Join with another email
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.roleToggle}>
                    {(["creator", "editor"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={cn(
                          styles.roleBtn,
                          role === r ? styles.roleBtnActive : styles.roleBtnInactive
                        )}
                      >
                        I&apos;m a {r}
                      </button>
                    ))}
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    className={styles.emailInput}
                  />
                  <Button type="submit" size="lg" className={styles.submitBtn} disabled={submitting}>
                    {submitting ? "Joining…" : "Join the waitlist"} <ArrowRight size={18} />
                  </Button>
                  {error && <p className={styles.error}>{error}</p>}
                  <p className={styles.disclaimer}>
                    No spam. Unsubscribe anytime. Free to join.
                  </p>
                </form>
              )}

              <div className={styles.footerLinks}>
                <Link href="/login" className={styles.loginLink}>
                  Already registered? Login →
                </Link>
                <Link href="/signup" className={styles.signupLink}>
                  Create account →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
