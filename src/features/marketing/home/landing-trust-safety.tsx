"use client";

import { ScrollReveal, staggerContainer, staggerItem } from "@/components/marketing/scroll-reveal";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Eye, Lock, Scale, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { LANDING_VISIBILITY } from "./landing-visibility";
import styles from "./landing-trust-safety.module.scss";

const TRUST_CARDS = [
  {
    role: "Creator",
    title: "Verified Creators",
    desc: "ID + channel ownership confirmed",
    count: "2,400+ verified creators onboarded",
  },
  {
    role: "Editor",
    title: "Verified Editors",
    desc: "Portfolio, skills & past work reviewed",
    count: "2,400+ verified editors onboarded",
  },
];

const SAFETY_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Escrow Protected Payments",
    desc: "Funds are held safely and released only after you approve the final delivery.",
  },
  {
    icon: Lock,
    title: "NDA & File Privacy",
    desc: "Raw footage is shared via secure links with watermark and auto-expiry.",
  },
  {
    icon: Scale,
    title: "Fair Dispute Resolution",
    desc: "A human team mediates every issue within 24 hours — no bots, no runaround.",
  },
  {
    icon: Eye,
    title: "Delivery approval",
    desc: "Creators review the final cut before escrow releases — no surprises on either side.",
  },
  {
    icon: UserCheck,
    title: "KYC Verified Profiles",
    desc: "Government ID + phone verification for every active creator and editor.",
  },
  {
    icon: Sparkles,
    title: "Quality Guarantee",
    desc: "Not happy? Free revisions or instant refund — backed by RentaEditor.",
  },
];

const AVATAR_COLORS = [
  styles.avatarViolet,
  styles.avatarIndigo,
  styles.avatarPurple,
  styles.avatarBlue,
];

function AvatarStack() {
  return (
    <div className={styles.avatarStack}>
      <div className={styles.avatarGroup}>
        {AVATAR_COLORS.map((color, i) => (
          <div
            key={i}
            className={cn(styles.avatar, color)}
          >
            {String.fromCharCode(65 + i)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingTrustSafety() {
  return (
    <section id="trust-safety" className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal className={styles.header}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} />
            Trust & Safety
          </span>
          <h2 className={styles.title}>
            Only{" "}
            <span className={styles.gradientVerified}>
              verified
            </span>{" "}
            creators & editors.
            <br />
            Every project, protected.
          </h2>
          <p className={styles.description}>
            RentaEditor is built on trust — every member is verified, every payment is protected, and every file is private.
          </p>
        </ScrollReveal>

        <div className={styles.trustGrid}>
          {TRUST_CARDS.map((card, i) => (
            <ScrollReveal
              key={card.title}
              variant={i === 0 ? "slideLeft" : "slideRight"}
              delay={i * 0.1}
              className={styles.trustCard}
            >
              <div className={styles.trustCardInner}>
                <div className={styles.trustIcon}>
                  <ShieldCheck size={22} className={styles.trustIconSvg} />
                </div>
                <div>
                  <div className={styles.roleRow}>
                    <span className={styles.roleBadge}>
                      {card.role}
                    </span>
                    <span className={styles.verifiedBadge}>
                      <span className={styles.verifiedDot} />
                      Verified
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardDesc}>{card.desc}</p>
                </div>
              </div>
              {LANDING_VISIBILITY.trustMemberCounts ? (
                <>
                  <AvatarStack />
                  <p className={styles.countText}>{card.count}</p>
                </>
              ) : null}
            </ScrollReveal>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className={styles.featuresGrid}
        >
          {SAFETY_FEATURES.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              className={styles.featureCard}
            >
              <div className={styles.featureIcon}>
                <f.icon size={18} />
              </div>
              <h4 className={styles.featureTitle}>{f.title}</h4>
              <p className={styles.featureDesc}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
