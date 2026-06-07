"use client";

import { ScrollReveal, staggerContainer, staggerItem } from "@/components/marketing/scroll-reveal";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import {
  Brain,
  Clapperboard,
  FolderOpen,
  IndianRupee,
  Link2,
  Lock,
  Smartphone,
  Zap,
} from "lucide-react";
import styles from "./landing-features-bento.module.scss";

type LayoutKey =
  | "mobileFirst"
  | "fastTurnaround"
  | "reels"
  | "pricing"
  | "workflow"
  | "portfolio"
  | "secure"
  | "ai";

const LAYOUT: Record<LayoutKey, string> = {
  mobileFirst: styles.layoutMobileFirst,
  fastTurnaround: styles.layoutFastTurnaround,
  reels: styles.layoutReels,
  pricing: styles.layoutPricing,
  workflow: styles.layoutWorkflow,
  portfolio: styles.layoutPortfolio,
  secure: styles.layoutSecure,
  ai: styles.layoutAi,
};

const FEATURES = [
  {
    icon: Smartphone,
    title: "Mobile-first editors",
    desc: "Editors who live in CapCut, VN and Premiere mobile.",
    tags: ["CapCut", "VN", "Premiere Mobile", "InShot"],
    layout: "mobileFirst" as LayoutKey,
  },
  {
    icon: Zap,
    title: "Fast turnaround",
    desc: "Most edits ship in under 24 hours.",
    layout: "fastTurnaround" as LayoutKey,
  },
  {
    icon: Clapperboard,
    title: "Reels & Shorts specialists",
    desc: "Vertical-first thinking, not afterthoughts.",
    layout: "reels" as LayoutKey,
  },
  {
    icon: IndianRupee,
    title: "Affordable pricing",
    desc: "Per-edit or monthly retainers from ₹400.",
    highlight: true,
    layout: "pricing" as LayoutKey,
  },
  {
    icon: Link2,
    title: "Creator-focused workflow",
    desc: "Briefs, revisions, deliverables — built for posting.",
    layout: "workflow" as LayoutKey,
  },
  {
    icon: FolderOpen,
    title: "Portfolio-based hiring",
    desc: "Hire on style, not resumes.",
    layout: "portfolio" as LayoutKey,
  },
  {
    icon: Lock,
    title: "Secure communication",
    desc: "In-app chat and file delivery.",
    layout: "secure" as LayoutKey,
  },
  {
    icon: Brain,
    title: "AI matching (soon)",
    desc: "Auto-suggest the right editor for each brief.",
    layout: "ai" as LayoutKey,
  },
];

export function LandingFeaturesBento() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal className={styles.header}>
          <h2 className={styles.title}>
            Everything a modern creator-editor duo needs
          </h2>
          <p className={styles.subtitle}>
            Built around the realities of vertical video, fast posting, and Indian budgets.
          </p>
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className={styles.grid}
        >
          {FEATURES.map((f) => {
            const isLarge = f.layout === "mobileFirst";
            return (
            <motion.div
              key={f.title}
              variants={staggerItem}
              className={cn(
                styles.card,
                LAYOUT[f.layout],
                f.highlight && styles.cardHighlight,
                isLarge && styles.cardLarge
              )}
            >
              {f.highlight && (
                <div className={styles.highlightGlow} />
              )}
              <div className={cn(styles.iconWrap, isLarge && styles.iconWrapLarge)}>
                <f.icon size={isLarge ? 22 : 18} />
              </div>
              <h3 className={cn(styles.cardTitle, isLarge ? styles.cardTitleLarge : styles.cardTitleSmall)}>{f.title}</h3>
              <p className={cn(styles.cardDesc, isLarge ? styles.cardDescLarge : styles.cardDescSmall)}>{f.desc}</p>
              {f.tags && (
                <div className={styles.tags}>
                  {f.tags.map((tag) => (
                    <span
                      key={tag}
                      className={styles.tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
