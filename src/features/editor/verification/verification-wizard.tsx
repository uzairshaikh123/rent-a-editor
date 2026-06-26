"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PortfolioLinksBatchForm } from "@/features/editor/verification/portfolio-links-batch-form";
import { SampleVideoDownload } from "@/features/editor/verification/sample-video-download";
import {
  SKILL_TEST_INSTRUCTIONS,
} from "@/features/editor/verification/verification.constants";
import {
  basicDetailsSchema,
  nichesSchema,
  requiredLabel,
  skillTestSchema,
  type BasicDetailsFormValues,
  type SkillTestFormValues,
} from "@/features/editor/verification/verification-schema";
import {
  useEditorOnboardingQuery,
  useSubmitVerificationMutation,
  useSyncPortfolioBatchMutation,
  useUpdateVerificationMutation,
} from "@/features/editor/hooks/use-editor-onboarding";
import { cn } from "@/lib/utils/cn";
import type { VerificationStatus } from "@/types";
import { yupResolver } from "@hookform/resolvers/yup";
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
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./verification-wizard.module.scss";

const STEPS = [
  { num: 1, title: "Basic details", icon: User },
  { num: 2, title: "Select niches", icon: Layers },
  { num: 3, title: "Portfolio links", icon: FileVideo },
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
  const syncPortfolioBatch = useSyncPortfolioBatchMutation();

  const verification = data?.verification;
  const portfolioItems = useMemo(
    () => data?.portfolioItems ?? [],
    [data?.portfolioItems]
  );

  const [selectedNiches, setSelectedNiches] = useState<string[]>([]);
  const [nicheError, setNicheError] = useState<string | null>(null);
  const [portfolioError, setPortfolioError] = useState<string | null>(null);

  const basicForm = useForm<BasicDetailsFormValues>({
    resolver: yupResolver(basicDetailsSchema),
    defaultValues: { fullName: "", phone: "", city: "", experience: "" },
    mode: "onTouched",
  });

  const skillForm = useForm<SkillTestFormValues>({
    resolver: yupResolver(skillTestSchema),
    defaultValues: { skillTestLink: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    if (!verification) return;
    basicForm.reset({
      fullName: verification.basicDetails?.fullName ?? "",
      phone: verification.basicDetails?.phone ?? "",
      city: verification.basicDetails?.city ?? "",
      experience: verification.basicDetails?.experience ?? "",
    });
    setSelectedNiches(verification.niches ?? []);
    skillForm.reset({ skillTestLink: verification.skillTestLink ?? "" });
  }, [verification, basicForm, skillForm]);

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

  const busy =
    updateVerification.isPending ||
    submitVerification.isPending ||
    syncPortfolioBatch.isPending;

  const onBasicSubmit = basicForm.handleSubmit((values) => {
    updateVerification.mutate({ step: 2, basicDetails: values });
  });

  const onNichesContinue = () => {
    setNicheError(null);
    try {
      nichesSchema.validateSync({ niches: selectedNiches });
      updateVerification.mutate({ step: 3, niches: selectedNiches });
    } catch (err) {
      if (err instanceof Error) {
        setNicheError(err.message);
      }
    }
  };

  const onPortfolioBatchSubmit = async (
    items: { id?: string; title: string; url: string }[]
  ) => {
    setPortfolioError(null);
    try {
      await syncPortfolioBatch.mutateAsync(items);
      await updateVerification.mutateAsync({
        step: 4,
        portfolioUploaded: true,
        portfolioLinks: items.map(({ title, url }) => ({ title, url })),
      });
    } catch (err) {
      setPortfolioError(
        err instanceof Error ? err.message : "Failed to save portfolio links"
      );
    }
  };

  const onSkillSubmit = skillForm.handleSubmit((values) => {
    submitVerification.mutate(values.skillTestLink.trim());
  });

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
        <Link href="/editor/dashboard" className={styles.backLink}>
          ← Back to dashboard
        </Link>

        <div className={styles.hero}>
          <div className={styles.heroIcon}>
            <ShieldCheck size={28} />
          </div>
          <h1 className={styles.heroTitle}>Editor verification</h1>
          <p className={styles.heroDesc}>
            Get verified to unlock projects, deliveries, earnings, and messages.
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
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={styles.stepContent}
                onSubmit={onBasicSubmit}
                noValidate
              >
                <h2 className={styles.stepTitle}>Basic details</h2>
                <p className={styles.fieldHint}>
                  Fields marked with <span className={styles.asterisk}>*</span> are required.
                </p>
                <Input
                  label={requiredLabel("Full name")}
                  error={basicForm.formState.errors.fullName?.message}
                  {...basicForm.register("fullName")}
                />
                <Input
                  label={requiredLabel("Phone")}
                  placeholder="+91 98765 43210"
                  error={basicForm.formState.errors.phone?.message}
                  {...basicForm.register("phone")}
                />
                <Input
                  label={requiredLabel("City")}
                  error={basicForm.formState.errors.city?.message}
                  {...basicForm.register("city")}
                />
                <Input
                  label={requiredLabel("Years of experience")}
                  placeholder="e.g. 2"
                  error={basicForm.formState.errors.experience?.message}
                  {...basicForm.register("experience")}
                />
                <Button type="submit" disabled={busy}>
                  Continue
                </Button>
              </motion.form>
            )}

            {verification.step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className={styles.stepTitleWithMargin}>Select your niches</h2>
                <p className={styles.fieldHint}>
                  Choose at least one niche <span className={styles.asterisk}>*</span> (max 5).
                </p>
                <div className={styles.nicheRow}>
                  {NICHE_OPTIONS.map((niche) => {
                    const on = selectedNiches.includes(niche);
                    const disabled = !on && selectedNiches.length >= 5;
                    return (
                      <button
                        key={niche}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setNicheError(null);
                          setSelectedNiches(
                            on
                              ? selectedNiches.filter((n) => n !== niche)
                              : [...selectedNiches, niche]
                          );
                        }}
                        className={cn(
                          styles.nicheBtn,
                          on ? styles.nicheBtnActive : styles.nicheBtnInactive,
                          disabled && styles.nicheBtnDisabled
                        )}
                      >
                        {niche}
                      </button>
                    );
                  })}
                </div>
                {nicheError && <p className={styles.formError}>{nicheError}</p>}
                <div className={styles.stepActions}>
                  <Button type="button" variant="outline" onClick={() => goToStep(1)}>
                    Back
                  </Button>
                  <Button type="button" disabled={busy} onClick={onNichesContinue}>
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
                <h2 className={styles.stepTitleWithSmallMargin}>Your 3 best project links</h2>
                <p className={styles.portfolioHint}>
                  Add all 3 sample edit links in one go <span className={styles.asterisk}>*</span>.
                  You can edit them anytime before continuing. Google Drive links preferred.
                </p>

                <PortfolioLinksBatchForm
                  portfolioItems={portfolioItems}
                  busy={busy}
                  submitLabel="Save all & continue"
                  onBack={() => goToStep(2)}
                  onSubmit={onPortfolioBatchSubmit}
                />

                {portfolioError && <p className={styles.formError}>{portfolioError}</p>}
              </motion.div>
            )}

            {verification.step === 4 && (
              <motion.form
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={styles.stepContent}
                onSubmit={onSkillSubmit}
                noValidate
              >
                <h2 className={styles.stepTitle}>Skill test</h2>
                <p className={styles.skillDesc}>
                  Edit the sample raw clip into a 30–60 second polished sample. Our team reviews
                  within 48 hours.
                </p>

                <SampleVideoDownload className={styles.sampleDownloadCard} />

                <div className={styles.instructionsCard}>
                  <p className={styles.instructionsTitle}>How to complete the skill test</p>
                  <ol className={styles.instructionsList}>
                    {SKILL_TEST_INSTRUCTIONS.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <Input
                  label={requiredLabel("Finished edit link")}
                  placeholder="Google Drive or YouTube unlisted link"
                  error={skillForm.formState.errors.skillTestLink?.message}
                  {...skillForm.register("skillTestLink")}
                />
                <div className={styles.stepActions}>
                  <Button type="button" variant="outline" onClick={() => goToStep(3)}>
                    Back
                  </Button>
                  <Button type="submit" disabled={busy}>
                    Submit for review
                  </Button>
                </div>
              </motion.form>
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
                          We&apos;re reviewing your submission. Projects, deliveries, earnings, and
                          messages unlock once you&apos;re approved.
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
                      {verification.status === "rejected" && (
                        <p className={styles.statusPendingText}>
                          Your submission was not approved. Update your portfolio or skill test and
                          resubmit from step 4.
                        </p>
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
