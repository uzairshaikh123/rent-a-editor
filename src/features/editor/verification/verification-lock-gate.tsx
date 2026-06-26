"use client";

import { Button } from "@/components/ui/button";
import { useEditorVerificationStatus } from "@/features/editor/hooks/use-editor-verification-status";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";
import styles from "./verification-lock-gate.module.scss";

interface VerificationLockGateProps {
  children: React.ReactNode;
  sectionLabel?: string;
}

export function VerificationLockGate({
  children,
  sectionLabel = "this section",
}: VerificationLockGateProps) {
  const { verified, isLoading, status } = useEditorVerificationStatus();

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading…
      </div>
    );
  }

  if (verified) {
    return <>{children}</>;
  }

  const pendingReview = status === "pending_review";

  return (
    <div className={styles.root}>
      <div className={styles.content} aria-hidden>
        {children}
      </div>
      <div className={styles.overlay}>
        <div className={styles.lockCard}>
          <div className={styles.lockIcon}>
            <Lock size={28} />
          </div>
          <h2 className={styles.lockTitle}>
            {pendingReview ? "Verification under review" : "Verification required"}
          </h2>
          <p className={styles.lockDesc}>
            {pendingReview
              ? `Your submission is being reviewed. ${sectionLabel} will unlock once you're approved — usually within 48 hours.`
              : `Complete editor verification to unlock ${sectionLabel}. Projects, deliveries, earnings, and messages stay locked until you're verified.`}
          </p>
          {!pendingReview && (
            <Link href="/verification">
              <Button className={styles.cta}>
                <ShieldCheck size={16} />
                Complete verification
              </Button>
            </Link>
          )}
          {pendingReview && (
            <Link href="/verification">
              <Button variant="outline">View verification status</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
