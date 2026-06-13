"use client";

import { ScrollReveal, staggerContainer, staggerItem } from "@/components/marketing/scroll-reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  FolderOpen,
  HandCoins,
  Heart,
  MessageCircle,
  Search,
  Send,
  Shield,
  Upload,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import styles from "./landing-product-features.module.scss";

const CREATOR_PAIN = [
  "Briefs scattered across Instagram DMs and WhatsApp",
  "No way to compare editor quotes side by side",
  "Payment anxiety — pay upfront or chase refunds",
  "Re-hiring good editors means starting from scratch",
];

const EDITOR_PAIN = [
  "Portfolio buried on social — no real storefront",
  "Hard to prove skills to strangers who DM once",
  "Competing for gigs with no fair proposal system",
  "Chasing creators for payment after delivery",
];

const CREATOR_FEATURES = [
  {
    icon: Briefcase,
    problem: "Briefs scattered across DMs and spreadsheets",
    title: "Post projects with full briefs",
    desc: "Title, style, platform, budget, deadline, and raw footage links — everything an editor needs upfront.",
  },
  {
    icon: Search,
    problem: "Guessing who is actually good at your niche",
    title: "Browse & filter editors",
    desc: "Search by niche, budget, ratings, and delivery speed before you hire.",
  },
  {
    icon: Send,
    problem: "Rate and timeline negotiations over messy chats",
    title: "Receive editor proposals",
    desc: "Editors pitch their rate and timeline. Compare offers and pick the best fit.",
  },
  {
    icon: Heart,
    problem: "Losing track of editors you loved working with",
    title: "Save favorite editors",
    desc: "Build a shortlist of go-to editors for your next Reel, Short, or long-form drop.",
  },
];

const EDITOR_FEATURES = [
  {
    icon: FolderOpen,
    problem: "No professional profile beyond Instagram reels",
    title: "Portfolio & public profile",
    desc: "Showcase samples, niches, pricing, and delivery speed from your editor studio.",
  },
  {
    icon: BadgeCheck,
    problem: "Creators don't trust unverified strangers",
    title: "Verification workflow",
    desc: "Multi-step onboarding with portfolio review and skill test for a verified badge.",
  },
  {
    icon: HandCoins,
    problem: "Waiting for DMs instead of real project leads",
    title: "Send proposals on projects",
    desc: "Bid on open briefs with your price, message, and estimated turnaround.",
  },
  {
    icon: Wallet,
    problem: "Payment delays and awkward follow-ups",
    title: "Track payouts & earnings",
    desc: "See completed work and payout history once creators approve your delivery.",
  },
];

const PROJECT_JOURNEY = [
  {
    step: "01",
    icon: Briefcase,
    title: "Creator posts a brief",
    desc: "Add your edit style, platform, budget, deadline, and raw footage links in one form.",
    actor: "creator" as const,
  },
  {
    step: "02",
    icon: Send,
    title: "Editors send proposals",
    desc: "Verified editors pitch their rate, timeline, and message. You compare and pick a winner.",
    actor: "editor" as const,
  },
  {
    step: "03",
    icon: Shield,
    title: "Creator pays into escrow",
    desc: "Funds move to PayU escrow — not to the editor yet. Everyone knows the deal is secured.",
    actor: "creator" as const,
  },
  {
    step: "04",
    icon: MessageCircle,
    title: "Both sides collaborate",
    desc: "Clarify the brief, share notes, and track updates in a dedicated project chat.",
    actor: "both" as const,
  },
  {
    step: "05",
    icon: Upload,
    title: "Editor delivers the cut",
    desc: "Submit the final edit via Google Drive, YouTube, or Vimeo. Creator gets a notification instantly.",
    actor: "editor" as const,
  },
  {
    step: "06",
    icon: BadgeCheck,
    title: "Approve & get paid",
    desc: "Creator approves the delivery or requests a revision. Escrow releases payment to the editor.",
    actor: "both" as const,
  },
];

const ACTOR_LABEL = {
  creator: "Creator",
  editor: "Editor",
  both: "Creator & Editor",
} as const;

function PainList({ items, variant }: { items: string[]; variant: "creator" | "editor" }) {
  return (
    <ul className={styles.painList}>
      {items.map((item) => (
        <li key={item} className={styles.painItem}>
          <span
            className={cn(
              styles.painIcon,
              variant === "creator" ? styles.painIconCreator : styles.painIconEditor
            )}
          >
            <X size={12} strokeWidth={2.5} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SolutionFeatureRow({
  icon: Icon,
  problem,
  title,
  desc,
  variant,
}: {
  icon: typeof Briefcase;
  problem: string;
  title: string;
  desc: string;
  variant: "creator" | "editor";
}) {
  return (
    <div className={styles.featureRow}>
      <div
        className={cn(
          styles.featureIcon,
          variant === "creator" ? styles.featureIconCreator : styles.featureIconEditor
        )}
      >
        <Icon size={18} />
      </div>
      <div className={styles.featureCopy}>
        <p className={styles.featureProblem}>
          <span
            className={cn(
              styles.featureProblemLabel,
              variant === "creator"
                ? styles.featureProblemLabelCreator
                : styles.featureProblemLabelEditor
            )}
          >
            Problem
          </span>
          {problem}
        </p>
        <div className={styles.featureSolution}>
          <ArrowRight
            size={14}
            className={cn(
              styles.featureArrow,
              variant === "creator" ? styles.featureArrowCreator : styles.featureArrowEditor
            )}
          />
          <div>
            <p className={styles.featureTitle}>{title}</p>
            <p className={styles.featureDesc}>{desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingProductFeatures() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal className={styles.header}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} />
            Problem → Solution
          </span>
          <h2 className={styles.title}>
            Hiring editors shouldn&apos;t live in{" "}
            <span className={styles.gradient}>DMs and spreadsheets</span>
          </h2>
          <p className={styles.subtitle}>
            Creators waste hours chasing edits. Editors lose gigs to chaos. RentaEditor
            replaces the broken workflow with one marketplace — briefs, proposals, escrow,
            deliveries, and chat in a single place.
          </p>
        </ScrollReveal>

        <div className={styles.problemGrid}>
          <ScrollReveal variant="slideLeft" className={cn(styles.problemPanel, styles.problemPanelCreator)}>
            <span className={cn(styles.problemLabel, styles.problemLabelCreator)}>The creator problem</span>
            <h3 className={styles.problemTitle}>Hiring is chaotic</h3>
            <p className={styles.problemDesc}>
              You need an edit today — but finding someone trusted, agreeing on price, and
              paying safely still happens across five different apps.
            </p>
            <PainList items={CREATOR_PAIN} variant="creator" />
          </ScrollReveal>

          <ScrollReveal variant="slideRight" className={cn(styles.problemPanel, styles.problemPanelEditor)}>
            <span className={cn(styles.problemLabel, styles.problemLabelEditor)}>The editor problem</span>
            <h3 className={styles.problemTitle}>Getting hired is harder than editing</h3>
            <p className={styles.problemDesc}>
              Your work is good — but without a verified profile, fair proposals, and
              protected payments, every gig feels like a gamble.
            </p>
            <PainList items={EDITOR_PAIN} variant="editor" />
          </ScrollReveal>
        </div>

        <ScrollReveal className={styles.bridge}>
          <div className={styles.bridgeLine} />
          <div className={styles.bridgePill}>
            <span className={styles.bridgeDot} />
            How RentaEditor solves it
          </div>
          <div className={styles.bridgeLine} />
        </ScrollReveal>

        <ScrollReveal className={styles.solutionHeader}>
          <h3 className={styles.solutionTitle}>
            The full toolkit for{" "}
            <span className={styles.gradient}>creators & editors</span>
          </h3>
          <p className={styles.solutionSubtitle}>
            A real marketplace — post briefs, negotiate proposals, pay through escrow,
            deliver edits, and chat in one place. No spreadsheets. No DMs lost in Instagram.
          </p>
        </ScrollReveal>

        <div className={styles.audienceGrid}>
          <ScrollReveal
            variant="slideLeft"
            className={cn(styles.audiencePanel, styles.audiencePanelCreator)}
          >
            <div className={cn(styles.audienceGlow, styles.audienceGlowCreator)} />
            <span className={cn(styles.audienceLabel, styles.audienceLabelCreator)}>
              <span className={cn(styles.audienceDot, styles.audienceDotCreator)} />
              For creators
            </span>
            <h3 className={styles.audienceTitle}>Hire without the chaos</h3>
            <p className={styles.audienceDesc}>
              From posting a brief to releasing payment — every step lives inside your
              creator dashboard.
            </p>
            <div className={styles.featureList}>
              {CREATOR_FEATURES.map((f) => (
                <SolutionFeatureRow key={f.title} {...f} variant="creator" />
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            variant="slideRight"
            className={cn(styles.audiencePanel, styles.audiencePanelEditor)}
          >
            <div className={cn(styles.audienceGlow, styles.audienceGlowEditor)} />
            <span className={cn(styles.audienceLabel, styles.audienceLabelEditor)}>
              <span className={cn(styles.audienceDot, styles.audienceDotEditor)} />
              For editors
            </span>
            <h3 className={styles.audienceTitle}>Turn edits into income</h3>
            <p className={styles.audienceDesc}>
              Build your portfolio, get verified, bid on projects, and get paid when
              creators approve your work.
            </p>
            <div className={styles.featureList}>
              {EDITOR_FEATURES.map((f) => (
                <SolutionFeatureRow key={f.title} {...f} variant="editor" />
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className={styles.journeyHeader}>
          <h3 className={styles.journeyTitle}>
            What a real project looks like on{" "}
            <span className={styles.gradient}>RentaEditor</span>
          </h3>
          <p className={styles.journeySubtitle}>
            From the first brief to the final payout — here&apos;s exactly how creators and
            editors work together on the platform. No guesswork, no chasing payments.
          </p>
        </ScrollReveal>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className={styles.journeyList}
        >
          {PROJECT_JOURNEY.map((item, index) => (
            <motion.li
              key={item.step}
              variants={staggerItem}
              className={styles.journeyStep}
            >
              {index < PROJECT_JOURNEY.length - 1 && (
                <span className={styles.journeyConnector} aria-hidden />
              )}
              <div className={styles.journeyCard}>
                <div className={styles.journeyCardTop}>
                  <span className={styles.journeyStepNum}>{item.step}</span>
                  <span
                    className={cn(
                      styles.journeyActor,
                      item.actor === "creator" && styles.journeyActorCreator,
                      item.actor === "editor" && styles.journeyActorEditor,
                      item.actor === "both" && styles.journeyActorBoth
                    )}
                  >
                    {ACTOR_LABEL[item.actor]}
                  </span>
                </div>
                <div className={styles.journeyIcon}>
                  <item.icon size={20} />
                </div>
                <h4 className={styles.journeyStepTitle}>{item.title}</h4>
                <p className={styles.journeyStepDesc}>{item.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <ScrollReveal className={styles.journeyNote}>
          <Shield size={16} className={styles.journeyNoteIcon} />
          <p>
            Payment stays in escrow until you approve the delivery. Editors only get paid
            when the work is done right — that&apos;s the trust layer built into every project.
          </p>
        </ScrollReveal>

        <ScrollReveal className={styles.ctaRow}>
          <Link href="/signup">
            <Button size="lg" className={styles.ctaPrimary}>
              Get started free <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/#how-it-works">
            <Button variant="outline" size="lg" className={styles.ctaSecondary}>
              See how it works
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
