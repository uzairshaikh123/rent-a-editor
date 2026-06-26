"use client";

import {
  SAMPLE_RAW_VIDEO_FILENAME,
  SAMPLE_RAW_VIDEO_URL,
} from "@/features/editor/verification/verification.constants";
import { Download, FileVideo } from "lucide-react";
import styles from "./sample-video-download.module.scss";

interface SampleVideoDownloadProps {
  variant?: "card" | "inline";
  className?: string;
}

export function SampleVideoDownload({
  variant = "card",
  className,
}: SampleVideoDownloadProps) {
  if (variant === "inline") {
    return (
      <a
        href={SAMPLE_RAW_VIDEO_URL}
        download={SAMPLE_RAW_VIDEO_FILENAME}
        className={className ?? styles.inlineBtn}
      >
        <Download size={16} />
        Download sample raw clip
      </a>
    );
  }

  return (
    <div className={className ?? styles.card}>
      <div className={styles.cardIcon}>
        <FileVideo size={22} />
      </div>
      <div className={styles.cardBody}>
        <p className={styles.cardTitle}>Skill test sample video</p>
        <p className={styles.cardDesc}>
          Download this raw clip, edit it into a 30–60 second sample, then upload your
          finished edit on the verification page.
        </p>
      </div>
      <a
        href={SAMPLE_RAW_VIDEO_URL}
        download={SAMPLE_RAW_VIDEO_FILENAME}
        className={styles.downloadBtn}
      >
        <Download size={16} />
        Download sample
      </a>
    </div>
  );
}
