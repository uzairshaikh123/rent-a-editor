"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useEditorOnboardingQuery,
  useSubmitVerificationMutation,
  useUpdateVerificationMutation,
} from "@/features/editor/hooks/use-editor-onboarding";
import { cn } from "@/lib/utils/cn";
import type { VerificationStatus } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  FileVideo,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
  User,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./verification-wizard.module.scss";

const STEPS = [
  { num: 1, title: "Basic details", icon: User },
  { num: 2, title: "Select niches", icon: Layers },
  { num: 3, title: "Upload portfolio", icon: FileVideo },
  { num: 4, title: "Skill test", icon: Sparkles },
  { num: 5, title: "Status", icon: ShieldCheck },
];

const NICHE_OPTIONS = [
  "Shorts",
  "Gaming",
  "Podcast",
  "Documentary",
  "Meme",
  "Travel",
  "Commercial",
  "Fitness",
];

export function VerificationWizard() {
  const { data, isLoading } = useEditorOnboardingQuery();
  const updateVerification = useUpdateVerificationMutation();
  const submitVerification = useSubmitVerificationMutation();

  const verification = data?.verification;
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    experience: "",
  });
  const [selectedNiches, setSelectedNiches] = useState<string[]>([]);
  const [skillLink, setSkillLink] = useState("");

  useEffect(() => {
    if (!verification) return;
    setForm({
      fullName: verification.basicDetails?.fullName ?? "",
      phone: verification.basicDetails?.phone ?? "",
      city: verification.basicDetails?.city ?? "",
      experience: verification.basicDetails?.experience ?? "",
    });
    setSelectedNiches(verification.niches ?? []);
    setSkillLink(verification.skillTestLink ?? "");
  }, [verification]);

  if (isLoading || !verification) {
    return (
      <div className={styles.loadingPage}>
        <Loader2 className={styles.loadingSpinner} size={18} />
        Loading verification…
      </div>
    );
  }

  const goToStep = (step: number) => {
    updateVerification.mutate({ step });
  };

  const statusDisplay: Record<
    VerificationStatus,
    { label: string; color: string; icon: typeof CheckCircle2 }
  > = {
    not_started: { label: "Not started", color: "text-zinc-500", icon: Clock },
    in_progress: { label: "In progress", color: "text-amber-400", icon: Clock },
    pending_review: { label: "Under review", color: "text-violet-300", icon: Clock },
    approved: { label: "Verified", color: "text-emerald-400", icon: CheckCircle2 },
    rejected: { label: "Rejected", color: "text-red-400", icon: XCircle },
  };

  const submitForReview = () => {
    submitVerification.mutate(skillLink.trim());
  };

  const busy = updateVerification.isPending || submitVerification.isPending;

  return (
    <div className={styles.page}>
      <div className={styles.gradientBg} />
      <div
        className={styles.gridBg}
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className={styles.container}>
        <Link
          href="/editor/dashboard"
          className={styles.backLink}
        >
          ← Back to dashboard
        </Link>

        <div className={styles.hero}>
          <div className={styles.heroIcon}>
            <ShieldCheck size={28} />
          </div>
          <h1 className={styles.heroTitle}>Editor verification</h1>
          <p className={styles.heroDesc}>
            Get verified to unlock premium projects and the verified badge.
          </p>
        </div>

        <div className={styles.steps}>
          {STEPS.map(({ num, title, icon: Icon }) => (
            <button
              key={num}
              type="button"
              onClick={() => num <= verification.step && goToStep(num)}
              className={cn(
                styles.stepBtn,
                verification.step === num && styles.stepCurrent,
                num < verification.step && styles.stepCompleted,
                num > verification.step && styles.stepPending
              )}
            >
              <div
                className={cn(
                  styles.stepCircle,
                  verification.step === num && styles.stepCircleCurrent,
                  num < verification.step && styles.stepCircleCompleted,
                  num > verification.step && styles.stepCirclePending
                )}
              >
                {num < verification.step ? <CheckCircle2 size={14} /> : <Icon size={14} />}
              </div>
              <span className={styles.stepLabel}>{title}</span>
            </button>
          ))}
        </div>

        <Card glass className={styles.wizardCard}>
          <AnimatePresence mode="wait">
            {verification.step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={styles.stepContent}
              >
                <h2 className={styles.stepTitle}>Basic details</h2>
                <Input
                  label="Full name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
                <Input
                  label="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <Input
                  label="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
                <Input
                  label="Years of experience"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                />
                <Button
                  disabled={busy}
                  onClick={() =>
                    updateVerification.mutate({
                      step: 2,
                      basicDetails: form,
                    })
                  }
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {verification.step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className={styles.stepTitleWithMargin}>Select your niches</h2>
                <div className={styles.nicheRow}>
                  {NICHE_OPTIONS.map((niche) => {
                    const on = selectedNiches.includes(niche);
                    return (
                      <button
                        key={niche}
                        type="button"
                        onClick={() =>
                          setSelectedNiches(
                            on
                              ? selectedNiches.filter((n) => n !== niche)
                              : [...selectedNiches, niche]
                          )
                        }
                        className={cn(
                          styles.nicheBtn,
                          on ? styles.nicheBtnActive : styles.nicheBtnInactive
                        )}
                      >
                        {niche}
                      </button>
                    );
                  })}
                </div>
                <div className={styles.stepActions}>
                  <Button variant="outline" onClick={() => goToStep(1)}>
                    Back
                  </Button>
                  <Button
                    disabled={busy}
                    onClick={() =>
                      updateVerification.mutate({ step: 3, niches: selectedNiches })
                    }
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {verification.step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className={styles.stepTitleWithSmallMargin}>Add portfolio links</h2>
                <p className={styles.portfolioHint}>
                  Add at least 3 sample edit links in your{" "}
                  <Link href="/editor/portfolio" className={styles.portfolioLink}>
                    portfolio
                  </Link>{" "}
                  before continuing. ({data?.portfolioItems.length ?? 0} links added)
                </p>
                <div className={styles.uploadZone}>
                  <FileVideo className={styles.uploadIcon} size={40} />
                  <p className={styles.uploadText}>
                    Paste YouTube, Drive, or Instagram links on the portfolio page — no file uploads
                  </p>
                </div>
                <div className={styles.stepActions}>
                  <Button variant="outline" onClick={() => goToStep(2)}>
                    Back
                  </Button>
                  <Button
                    disabled={busy}
                    onClick={() =>
                      updateVerification.mutate({ step: 4, portfolioUploaded: true })
                    }
                  >
                    I&apos;ve added sample links
                  </Button>
                </div>
              </motion.div>
            )}

            {verification.step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={styles.stepContent}
              >
                <h2 className={styles.stepTitle}>Skill test</h2>
                <p className={styles.skillDesc}>
                  Submit a 30–60 second raw clip edit sample. Our team reviews within 48 hours.
                </p>
                <Input
                  label="Sample edit link"
                  placeholder="Google Drive or YouTube unlisted link"
                  value={skillLink}
                  onChange={(e) => setSkillLink(e.target.value)}
                />
                <div className={styles.stepActions}>
                  <Button variant="outline" onClick={() => goToStep(3)}>
                    Back
                  </Button>
                  <Button onClick={submitForReview} disabled={!skillLink.trim() || busy}>
                    Submit for review
                  </Button>
                </div>
              </motion.div>
            )}

            {verification.step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={styles.statusContent}
              >
                {(() => {
                  const s = statusDisplay[verification.status];
                  const Icon = s.icon;
                  return (
                    <>
                      <Icon className={cn(styles.statusIcon, s.color)} size={48} />
                      <h2 className={styles.statusTitle}>{s.label}</h2>
                      {verification.status === "pending_review" && (
                        <p className={styles.statusPendingText}>
                          We&apos;re reviewing your submission…
                        </p>
                      )}
                      {verification.status === "approved" && (
                        <>
                          <p className={styles.statusApprovedText}>
                            You&apos;re now a verified editor on RentaEditor!
                          </p>
                          <Badge type="verified" className={styles.statusBadge} />
                          <Link href="/editor/dashboard" className={styles.dashboardLink}>
                            <Button>Go to dashboard</Button>
                          </Link>
                        </>
                      )}
                    </>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </div>
  );
}
