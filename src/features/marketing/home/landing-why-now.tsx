"use client";

import { AnimatedStat } from "@/components/ui/count-up";
import { ScrollReveal, staggerContainer, staggerItem } from "@/components/marketing/scroll-reveal";
import { motion } from "framer-motion";
import styles from "./landing-why-now.module.scss";

const STATS = [
  { value: "80M+", label: "Creators in India", desc: "And growing every month." },
  { value: "2B+", label: "Short-form views daily", desc: "Reels, Shorts, TikTok-style content." },
  { value: "500K+", label: "Mobile editors needed", desc: "Demand far outpaces supply today." },
  { value: "73%", label: "Creators outsource edits", desc: "They want speed, not software." },
];

export function LandingWhyNow() {
  return (
    <section id="why-now" className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal className={styles.header}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} />
            Why Now
          </span>
          <h2 className={styles.title}>
            The creator economy is{" "}
            <span className={styles.gradientExploding}>
              exploding
            </span>
          </h2>
          <p className={styles.subtitle}>
            Short-form content has rewired the internet. India is the next epicenter.
          </p>
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className={styles.grid}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className={styles.statCard}
            >
              <p className={styles.statValue}>
                <AnimatedStat value={stat.value} duration={2.2} />
              </p>
              <p className={styles.statLabel}>{stat.label}</p>
              <p className={styles.statDesc}>{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
