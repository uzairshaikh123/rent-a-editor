"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import { Input, Textarea } from "@/components/ui/input";
import {
  postProjectSchema,
  STEP_FIELDS,
  type PostProjectFormValues,
} from "@/features/creator/post-project/post-project-schema";
import { useCreateProjectMutation } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import { yupResolver } from "@hookform/resolvers/yup";
import { format, isValid, parseISO } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import styles from "./post-project-form.module.scss";

const NICHES = ["Shorts", "Gaming", "Podcast", "Travel", "Meme", "Commercial", "Fitness"];
const PLATFORMS = ["Instagram Reels", "YouTube Shorts", "TikTok", "YouTube", "Other"];
const STYLES = ["Fast cuts", "Cinematic", "Clean / minimal", "Meme / chaotic", "Subtitle-heavy"];
const ASPECT_RATIOS = ["9:16 (vertical)", "16:9 (landscape)", "1:1 (square)", "4:5 (portrait feed)"];
const CLIP_DURATIONS = ["15 sec", "30 sec", "60 sec", "90 sec", "Custom per brief"];
const REVISION_OPTIONS = [
  { value: 1, label: "1 revision" },
  { value: 2, label: "2 revisions" },
  { value: 3, label: "3 revisions" },
  { value: 99, label: "Unlimited" },
];
const DELIVERABLE_OPTIONS = [
  "Edited MP4 exports",
  "Thumbnail designs",
  "Subtitle / SRT file",
  "Project file (Premiere / CapCut)",
  "Vertical + horizontal versions",
  "Licensed music mix",
];
const MUSIC_OPTIONS = ["Creator provides", "Royalty-free only", "Trending audio OK", "No music"];
const SUBTITLE_OPTIONS = ["Burned-in captions", "Separate SRT", "No subtitles", "Auto-style captions"];
const COLOR_GRADES = ["Natural", "Warm / cinematic", "High contrast", "Brand LUT provided", "Match reference"];

const STEPS = [
  { num: 1, title: "Overview" },
  { num: 2, title: "Scope" },
  { num: 3, title: "Creative" },
  { num: 4, title: "Assets" },
  { num: 5, title: "Review" },
] as const;

const TOTAL_STEPS = STEPS.length;

const DEFAULT_VALUES: PostProjectFormValues = {
  title: "",
  description: "",
  budget: undefined as unknown as number,
  deadline: "",
  videoCount: 1,
  revisionsAllowed: 2,
  rawFootageDuration: "",
  clipDuration: CLIP_DURATIONS[2],
  aspectRatio: ASPECT_RATIOS[0],
  deliverables: ["Edited MP4 exports"],
  niche: NICHES[0],
  platform: PLATFORMS[0],
  editingStyle: STYLES[0],
  musicPreference: MUSIC_OPTIONS[0],
  subtitleStyle: SUBTITLE_OPTIONS[0],
  colorGrade: COLOR_GRADES[0],
  brandGuidelines: "",
  hooksRequired: true,
  ctaText: "",
  footageLink: "",
  referenceLinks: "",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className={styles.sectionTitle}>{children}</h3>;
}

function ReviewRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className={styles.reviewRow}>
      <span className={styles.reviewLabel}>{label}</span>
      <span className={styles.reviewValue}>{value}</span>
    </div>
  );
}

export function PostProjectForm() {
  const router = useRouter();
  const createProject = useCreateProjectMutation();
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<PostProjectFormValues>({
    resolver: yupResolver(postProjectSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const values = watch();

  const revisionLabel =
    REVISION_OPTIONS.find((r) => r.value === values.revisionsAllowed)?.label ??
    `${values.revisionsAllowed} revisions`;

  const goNext = async () => {
    setSubmitError(null);
    const fields = STEP_FIELDS[step as keyof typeof STEP_FIELDS];
    if (!fields) {
      setStep((s) => Math.min(TOTAL_STEPS, s + 1));
      return;
    }
    const valid = await trigger([...fields]);
    if (valid) setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const goBack = () => {
    setSubmitError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const publishProject = handleSubmit((data) => {
    setSubmitError(null);
    createProject.mutate(
      {
        title: data.title.trim(),
        description: data.description.trim(),
        budget: data.budget,
        deadline:
          data.deadline ||
          new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
        editingStyle: data.editingStyle,
        platform: data.platform,
        niche: data.niche,
        videoCount: data.videoCount,
        revisionsAllowed: data.revisionsAllowed,
        aspectRatio: data.aspectRatio,
        clipDuration: data.clipDuration,
        rawFootageDuration: data.rawFootageDuration?.trim() || undefined,
        deliverables: data.deliverables,
        referenceLinks: data.referenceLinks?.trim() || undefined,
        footageLink: data.footageLink?.trim() || undefined,
        musicPreference: data.musicPreference,
        subtitleStyle: data.subtitleStyle,
        brandGuidelines: data.brandGuidelines?.trim() || undefined,
        colorGrade: data.colorGrade,
        hooksRequired: data.hooksRequired,
        ctaText: data.ctaText?.trim() || undefined,
      },
      {
        onSuccess: () => router.push("/creator/projects"),
        onError: (err) => setSubmitError(err.message),
      }
    );
  });

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step !== TOTAL_STEPS) return;
    void publishProject();
  };

  const handleFormKeyDown = (event: React.KeyboardEvent<HTMLFormElement>) => {
    if (event.key !== "Enter" || step === TOTAL_STEPS) return;
    const target = event.target as HTMLElement;
    if (target.tagName === "TEXTAREA") return;
    event.preventDefault();
  };

  const deadlineDisplay = (() => {
    if (!values.deadline) return "7 days from today (default)";
    const parsed = parseISO(values.deadline);
    return isValid(parsed) ? format(parsed, "PPP") : values.deadline;
  })();

  return (
    <form
      onSubmit={handleFormSubmit}
      onKeyDown={handleFormKeyDown}
      noValidate
      className={styles.wrapper}
    >
      <div className={styles.hero}>
        <h2 className={styles.heroTitle}>Post a new project</h2>
        <p className={styles.description}>
          Step {step} of {TOTAL_STEPS} — build a complete brief so editors know exactly
          what to deliver.
        </p>
      </div>

      <div className={styles.steps}>
        {STEPS.map(({ num, title: stepTitle }) => {
          const isCurrent = step === num;
          const isCompleted = step > num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => num < step && setStep(num)}
              disabled={num > step}
              className={cn(
                styles.stepBtn,
                isCurrent && styles.stepCurrent,
                isCompleted && styles.stepCompleted,
                !isCurrent && !isCompleted && styles.stepPending
              )}
            >
              <span
                className={cn(
                  styles.stepCircle,
                  isCurrent && styles.stepCircleCurrent,
                  isCompleted && styles.stepCircleCompleted,
                  !isCurrent && !isCompleted && styles.stepCirclePending
                )}
              >
                {isCompleted ? <Check size={14} /> : num}
              </span>
              <span className={styles.stepLabel}>{stepTitle}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.progressTrack}>
        <div
          className={styles.progressFill}
          style={{ width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
        >
          <Card glass className={styles.wizardCard}>
            {step === 1 && (
              <div className={styles.section}>
                <SectionTitle>Project overview</SectionTitle>
                <Input
                  label="Project title"
                  placeholder="e.g. 10 Gaming Shorts for YouTube"
                  error={errors.title?.message}
                  {...register("title")}
                />
                <Textarea
                  label="Creative brief"
                  placeholder="Goals, tone, pacing, what to cut, what to keep..."
                  error={errors.description?.message}
                  {...register("description")}
                />
                <div className={styles.grid2}>
                  <Input
                    label="Budget (₹)"
                    type="number"
                    min={100}
                    placeholder="2500"
                    error={errors.budget?.message}
                    {...register("budget", { valueAsNumber: true })}
                  />
                  <Controller
                    name="deadline"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        label="Deadline"
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.deadline?.message}
                        placeholder="Select deadline"
                      />
                    )}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className={styles.section}>
                <SectionTitle>Scope & deliverables</SectionTitle>
                <div className={styles.grid3}>
                  <Input
                    label="Number of videos / clips"
                    type="number"
                    min={1}
                    error={errors.videoCount?.message}
                    {...register("videoCount", { valueAsNumber: true })}
                  />
                  <div className={styles.field}>
                    <label htmlFor="revisionsAllowed" className={styles.fieldLabel}>
                      Revisions included
                    </label>
                    <select
                      id="revisionsAllowed"
                      className={cn(
                        styles.select,
                        errors.revisionsAllowed && styles.selectError
                      )}
                      {...register("revisionsAllowed", { valueAsNumber: true })}
                    >
                      {REVISION_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={value} className={styles.option}>
                          {label}
                        </option>
                      ))}
                    </select>
                    {errors.revisionsAllowed?.message && (
                      <p className={styles.fieldError}>{errors.revisionsAllowed.message}</p>
                    )}
                  </div>
                  <Input
                    label="Raw footage length (approx.)"
                    placeholder="e.g. 45 min podcast"
                    error={errors.rawFootageDuration?.message}
                    {...register("rawFootageDuration")}
                  />
                </div>
                <Controller
                  name="clipDuration"
                  control={control}
                  render={({ field }) => (
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Target clip length</label>
                      <div className={styles.chipRow}>
                        {CLIP_DURATIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => field.onChange(opt)}
                            className={cn(
                              styles.chip,
                              field.value === opt ? styles.chipActive : styles.chipInactive
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.clipDuration?.message && (
                        <p className={styles.fieldError}>{errors.clipDuration.message}</p>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name="aspectRatio"
                  control={control}
                  render={({ field }) => (
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Aspect ratio</label>
                      <div className={styles.chipRow}>
                        {ASPECT_RATIOS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => field.onChange(opt)}
                            className={cn(
                              styles.chip,
                              field.value === opt ? styles.chipActive : styles.chipInactive
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.aspectRatio?.message && (
                        <p className={styles.fieldError}>{errors.aspectRatio.message}</p>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name="deliverables"
                  control={control}
                  render={({ field }) => (
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>
                        What should the editor deliver?
                      </label>
                      <div className={styles.chipRow}>
                        {DELIVERABLE_OPTIONS.map((item) => {
                          const selected = field.value?.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                const next = selected
                                  ? field.value.filter((d: string) => d !== item)
                                  : [...(field.value ?? []), item];
                                field.onChange(next);
                              }}
                              className={cn(
                                styles.deliverableChip,
                                selected
                                  ? styles.deliverableActive
                                  : styles.deliverableInactive
                              )}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                      {errors.deliverables?.message && (
                        <p className={styles.fieldError}>{errors.deliverables.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>
            )}

            {step === 3 && (
              <div className={styles.section}>
                <SectionTitle>Creative direction</SectionTitle>
                <Controller
                  name="niche"
                  control={control}
                  render={({ field }) => (
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Niche</label>
                      <div className={styles.chipRow}>
                        {NICHES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => field.onChange(opt)}
                            className={cn(
                              styles.chip,
                              field.value === opt ? styles.chipActive : styles.chipInactive
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.niche?.message && (
                        <p className={styles.fieldError}>{errors.niche.message}</p>
                      )}
                    </div>
                  )}
                />
                <div className={styles.grid2}>
                  <div className={styles.field}>
                    <label htmlFor="platform" className={styles.fieldLabel}>Platform</label>
                    <select
                      id="platform"
                      className={cn(styles.select, errors.platform && styles.selectError)}
                      {...register("platform")}
                    >
                      {PLATFORMS.map((p) => (
                        <option key={p} value={p} className={styles.option}>{p}</option>
                      ))}
                    </select>
                    {errors.platform?.message && (
                      <p className={styles.fieldError}>{errors.platform.message}</p>
                    )}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="editingStyle" className={styles.fieldLabel}>
                      Editing style
                    </label>
                    <select
                      id="editingStyle"
                      className={cn(styles.select, errors.editingStyle && styles.selectError)}
                      {...register("editingStyle")}
                    >
                      {STYLES.map((s) => (
                        <option key={s} value={s} className={styles.option}>{s}</option>
                      ))}
                    </select>
                    {errors.editingStyle?.message && (
                      <p className={styles.fieldError}>{errors.editingStyle.message}</p>
                    )}
                  </div>
                </div>
                <div className={styles.grid2}>
                  <div className={styles.field}>
                    <label htmlFor="musicPreference" className={styles.fieldLabel}>Music</label>
                    <select
                      id="musicPreference"
                      className={styles.select}
                      {...register("musicPreference")}
                    >
                      {MUSIC_OPTIONS.map((m) => (
                        <option key={m} value={m} className={styles.option}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="subtitleStyle" className={styles.fieldLabel}>
                      Subtitles / captions
                    </label>
                    <select
                      id="subtitleStyle"
                      className={styles.select}
                      {...register("subtitleStyle")}
                    >
                      {SUBTITLE_OPTIONS.map((s) => (
                        <option key={s} value={s} className={styles.option}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <Controller
                  name="colorGrade"
                  control={control}
                  render={({ field }) => (
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Color grade</label>
                      <div className={styles.chipRow}>
                        {COLOR_GRADES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => field.onChange(opt)}
                            className={cn(
                              styles.chip,
                              field.value === opt ? styles.chipActive : styles.chipInactive
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.colorGrade?.message && (
                        <p className={styles.fieldError}>{errors.colorGrade.message}</p>
                      )}
                    </div>
                  )}
                />
                <Textarea
                  label="Brand guidelines"
                  placeholder="Colors, fonts, logo placement..."
                  error={errors.brandGuidelines?.message}
                  {...register("brandGuidelines")}
                />
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    {...register("hooksRequired")}
                  />
                  <span className={styles.checkboxText}>
                    Require strong hook in first 2–3 seconds on every clip
                  </span>
                </label>
                <Input
                  label="Call-to-action text (optional)"
                  placeholder="e.g. Follow for part 2"
                  error={errors.ctaText?.message}
                  {...register("ctaText")}
                />
              </div>
            )}

            {step === 4 && (
              <div className={styles.section}>
                <SectionTitle>Assets & references</SectionTitle>
                <Input
                  label="Raw footage link"
                  placeholder="Google Drive, Dropbox, or WeTransfer URL"
                  error={errors.footageLink?.message}
                  {...register("footageLink")}
                />
                <Textarea
                  label="Reference links"
                  placeholder="Example reels, mood boards (one per line)"
                  error={errors.referenceLinks?.message}
                  {...register("referenceLinks")}
                />
              </div>
            )}

            {step === 5 && (
              <div className={styles.section}>
                <SectionTitle>Review your brief</SectionTitle>
                <div className={styles.reviewGrid}>
                  <ReviewRow label="Title" value={values.title || "—"} />
                  <ReviewRow
                    label="Budget"
                    value={values.budget ? `₹${values.budget}` : "—"}
                  />
                  <ReviewRow label="Deadline" value={deadlineDisplay} />
                  <ReviewRow label="Videos" value={values.videoCount} />
                  <ReviewRow label="Revisions" value={revisionLabel} />
                  <ReviewRow label="Clip length" value={values.clipDuration} />
                  <ReviewRow label="Aspect ratio" value={values.aspectRatio} />
                  <ReviewRow label="Niche" value={values.niche} />
                  <ReviewRow label="Platform" value={values.platform} />
                  <ReviewRow label="Style" value={values.editingStyle} />
                  <ReviewRow
                    label="Deliverables"
                    value={values.deliverables?.join(", ") || "—"}
                  />
                  {values.footageLink && (
                    <ReviewRow label="Footage" value={values.footageLink} />
                  )}
                </div>
                <p className={styles.reviewBrief}>{values.description}</p>
              </div>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>

      {submitError && <p className={styles.error}>{submitError}</p>}

      <div className={styles.footer}>
        {step > 1 ? (
          <Button type="button" variant="outline" onClick={goBack}>
            <ArrowLeft size={16} />
            Back
          </Button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <Button type="button" onClick={goNext}>
            Continue
            <ArrowRight size={16} />
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            disabled={createProject.isPending}
            onClick={() => void publishProject()}
          >
            {createProject.isPending ? (
              <>
                <Loader2 size={18} className={styles.spinner} />
                Publishing…
              </>
            ) : (
              "Publish brief to marketplace"
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
