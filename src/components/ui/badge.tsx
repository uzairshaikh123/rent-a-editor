import { cn } from "@/lib/utils/cn";
import type { BadgeType } from "@/types";
import styles from "./badge.module.scss";

const badgeTypeClass: Record<BadgeType, string> = {
  verified: styles.verified,
  beginner: styles.beginner,
  pro: styles.pro,
};

const badgeLabels: Record<BadgeType, string> = {
  verified: "Verified",
  beginner: "Beginner",
  pro: "Pro Editor",
};

interface BadgeProps {
  type: BadgeType;
  className?: string;
}

export function Badge({ type, className }: BadgeProps) {
  return (
    <span className={cn(styles.base, badgeTypeClass[type], className)}>
      {badgeLabels[type]}
    </span>
  );
}

export function StatusBadge({
  label,
  variant = "default",
  className,
}: {
  label: string;
  variant?: "default" | "success" | "warning" | "purple";
  className?: string;
}) {
  const variantClass = {
    default: styles.statusDefault,
    success: styles.statusSuccess,
    warning: styles.statusWarning,
    purple: styles.statusPurple,
  };

  return (
    <span className={cn(styles.statusBase, variantClass[variant], className)}>
      {label}
    </span>
  );
}
