"use client";

import { BadgeCheck } from "lucide-react";
import styles from "./verified-badge-icon.module.scss";

export function VerifiedBadgeIcon({ title = "Verified editor" }: { title?: string }) {
  return (
    <span className={styles.root} title={title} aria-label={title}>
      <BadgeCheck size={14} strokeWidth={2.25} />
    </span>
  );
}
