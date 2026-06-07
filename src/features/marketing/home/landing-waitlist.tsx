"use client";

import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { getItem, setItem } from "@/lib/storage/client";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./landing-waitlist.module.scss";

const WAITLIST_KEY = "rentaeditor_waitlist";

interface WaitlistEntry {
  email: string;
  role: "creator" | "editor";
  joinedAt: string;
}

export function LandingWaitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"creator" | "editor">("creator");
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(2847);

  useEffect(() => {
    const list = getItem<WaitlistEntry[]>(WAITLIST_KEY, []);
    setCount(list.length + 2847);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const list = getItem<WaitlistEntry[]>(WAITLIST_KEY, []);
    if (!list.some((entry) => entry.email === email.trim().toLowerCase())) {
      list.push({
        email: email.trim().toLowerCase(),
        role,
        joinedAt: new Date().toISOString(),
      });
      setItem(WAITLIST_KEY, list);
      setCount((c) => c + 1);
    }
    setSubmitted(true);
    setEmail("");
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
                    We&apos;ll notify you when RentaEditor opens in your region.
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
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.emailInput}
                  />
                  <Button type="submit" size="lg" className={styles.submitBtn}>
                    Join the waitlist <ArrowRight size={18} />
                  </Button>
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
