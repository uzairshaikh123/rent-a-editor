"use client";

import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { FORMSPREE_WAITLIST_FORM_ID } from "@/features/marketing/constants/formspree";
import {
  DISPOSABLE_EMAIL_MESSAGE,
  isDisposableEmail,
} from "@/features/marketing/utils/waitlist-validation";
import { cn } from "@/lib/utils/cn";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./landing-waitlist.module.scss";

const DISPLAY_BASELINE = 2847;

export function LandingWaitlist() {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_WAITLIST_FORM_ID);
  const [role, setRole] = useState<"creator" | "editor">("creator");
  const [clientError, setClientError] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setClientError(null);

    const form = event.currentTarget;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
    const trimmed = emailInput?.value.trim() ?? "";

    if (!trimmed) return;

    if (isDisposableEmail(trimmed)) {
      setClientError(DISPOSABLE_EMAIL_MESSAGE);
      return;
    }

    await handleSubmit(event);
  };

  const handleJoinAnother = () => {
    reset();
    setClientError(null);
    setRole("creator");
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
                <span className={styles.gradientTitle}>Rent a Editor</span>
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
                  <CountUp end={DISPLAY_BASELINE} format suffix="+" duration={2} />
                </span>{" "}
                creators & editors already on the list
              </p>
            </div>

            <div>
              {state.succeeded ? (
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
                    Thanks for joining! We&apos;ll email you when Rent a Editor opens for{" "}
                    {role === "editor" ? "editors" : "creators"} in your region.
                  </p>
                  <button type="button" onClick={handleJoinAnother} className={styles.resetBtn}>
                    Join with another email
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className={styles.form}>
                  <input type="hidden" name="role" value={role} />
                  <input type="hidden" name="_subject" value="RentaEditor waitlist signup" />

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
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    onChange={() => {
                      if (clientError) setClientError(null);
                    }}
                    className={styles.emailInput}
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className={styles.error}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className={styles.submitBtn}
                    disabled={state.submitting}
                  >
                    {state.submitting ? "Joining…" : "Join the waitlist"}{" "}
                    <ArrowRight size={18} />
                  </Button>

                  {clientError && <p className={styles.error}>{clientError}</p>}
                  <ValidationError errors={state.errors} className={styles.error} />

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
