"use client";

import type { Project } from "@/types";
import { cn } from "@/lib/utils/cn";
import { IndianRupee } from "lucide-react";
import styles from "./project-budget-display.module.scss";

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getNegotiatedAmount(project: Project) {
  return project.agreedBudget ?? project.proposedBudget;
}

function getNegotiatedLabel(project: Project) {
  return project.pricingLabel ?? (project.agreedBudget != null ? "Agreed rate" : "Proposed rate");
}

interface ProjectBudgetDisplayProps {
  project: Project;
  variant?: "card" | "sidebar" | "compact";
  className?: string;
}

export function ProjectBudgetDisplay({
  project,
  variant = "card",
  className,
}: ProjectBudgetDisplayProps) {
  const negotiated = getNegotiatedAmount(project);
  const showNegotiated = negotiated != null;
  const differsFromPosted =
    showNegotiated && negotiated !== project.budget;

  if (variant === "compact") {
    return (
      <div className={cn(styles.compactBlock, className)}>
        <IndianRupee size={14} className={styles.compactIcon} />
        <div className={styles.compactPrices}>
          {showNegotiated ? (
            <>
              <span
                className={cn(
                  differsFromPosted ? styles.compactPosted : styles.compactPostedSame
                )}
              >
                {formatInr(project.budget)} posted
              </span>
              <span className={styles.compactSecondary}>
                {formatInr(negotiated!)} {getNegotiatedLabel(project).toLowerCase()}
              </span>
            </>
          ) : (
            <span className={cn(styles.value, styles.valueSm)}>
              {formatInr(project.budget)}
            </span>
          )}
        </div>
      </div>
    );
  }

  const valueSize = variant === "sidebar" ? styles.valueMd : styles.valueSm;

  return (
    <div
      className={cn(
        styles.root,
        variant === "card" && styles.rootInline,
        className
      )}
    >
      <div className={cn(styles.rowStacked, showNegotiated && styles.row)}>
        <span className={styles.label}>Posted budget</span>
        <span
          className={cn(
            styles.value,
            valueSize,
            differsFromPosted && styles.postedValue
          )}
        >
          {formatInr(project.budget)}
        </span>
      </div>

      {showNegotiated && (
        <>
          {variant === "card" && <span className={styles.divider} aria-hidden />}
          <div className={cn(styles.rowStacked, styles.row)}>
            <span className={styles.label}>{getNegotiatedLabel(project)}</span>
            <span className={cn(styles.value, valueSize, styles.valueHighlight)}>
              {formatInr(negotiated!)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
