"use client";

import { motion } from "framer-motion";
import { Radio, Sparkles, Upload } from "lucide-react";
import styles from "./landing-how-it-works.module.scss";

const CREATOR_STEPS = [
  {
    num: "01",
    title: "Post Your Requirement",
    desc: "Describe the edits you need — Reels, Shorts, podcast clips, gaming edits, or social content.",
    visual: "brief",
  },
  {
    num: "02",
    title: "Get Matched Instantly",
    desc: "Our engine recommends editors by style, niche, pricing, and delivery speed in seconds.",
    visual: "match",
  },
  {
    num: "03",
    title: "Receive Edited Content",
    desc: "Get polished, social-ready videos with hooks, captions, and retention-optimized cuts.",
    visual: "deliver",
  },
];

const EDITOR_STEPS = [
  {
    num: "01",
    title: "Create Your Portfolio",
    desc: "Upload sample edits, set your pricing, delivery speed, and editing style — all from your phone.",
    visual: "portfolio",
  },
  {
    num: "02",
    title: "Get Creator Projects",
    desc: "Live notifications when creators in your niche need edits. Accept the ones you love.",
    visual: "projects",
  },
  {
    num: "03",
    title: "Earn From Your Skills",
    desc: "Turn mobile editing into freelance income — no expensive setup, no office, no gatekeepers.",
    visual: "earn",
  },
];

function BriefMockup() {
  return (
    <div className={styles.mockBrief}>
      <p className={styles.mockLabel}>New brief</p>
      <div className={styles.mockTags}>
        {["Reels", "Shorts", "Podcasts"].map((t) => (
          <span key={t} className={styles.mockTag}>
            {t}
          </span>
        ))}
      </div>
      <div className={styles.mockUpload}>
        <Upload size={14} className={styles.mockUploadIcon} />
        <span className={styles.mockUploadText}>raw_clips.mp4</span>
      </div>
    </div>
  );
}

function MatchMockup() {
  const editors = [
    { name: "Aarav", price: "₹500", rating: "4.9" },
    { name: "Mia", price: "₹650", rating: "4.8" },
    { name: "Kenji", price: "₹550", rating: "5.0" },
  ];
  return (
    <div className={styles.mockMatchList}>
      {editors.map((e) => (
        <div key={e.name} className={styles.mockMatchRow}>
          <div className={styles.mockMatchAvatar}>
            {e.name[0]}
          </div>
          <div className={styles.mockMatchInfo}>
            <p className={styles.mockMatchName}>{e.name}</p>
            <p className={styles.mockMatchRating}>★ {e.rating}</p>
          </div>
          <span className={styles.mockMatchPrice}>{e.price}</span>
        </div>
      ))}
    </div>
  );
}

function DeliverMockup() {
  return (
    <div className={styles.mockDeliver}>
      <div className={styles.mockBefore}>
        <p className={styles.mockPanelLabelBefore}>Before</p>
        <div className={styles.mockVideoBefore} />
      </div>
      <div className={styles.mockAfter}>
        <p className={styles.mockPanelLabelAfter}>After</p>
        <div className={styles.mockVideoAfter} />
        <div className={styles.mockProgress}>
          <div className={styles.mockProgressBar} />
        </div>
      </div>
    </div>
  );
}

function PortfolioMockup() {
  return (
    <div className={styles.mockPortfolio}>
      <div className={styles.mockPortfolioHeader}>
        <div className={styles.mockPortfolioAvatar} />
        <div>
          <p className={styles.mockPortfolioName}>Your profile</p>
          <p className={styles.mockPortfolioMeta}>4 samples uploaded</p>
        </div>
      </div>
      <div className={styles.mockPortfolioGrid}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={styles.mockPortfolioThumb} />
        ))}
      </div>
    </div>
  );
}

function ProjectsMockup() {
  const items = [
    { title: "New Reel Project", price: "₹1,500", time: "3hr" },
    { title: "Podcast Clips Needed", price: "₹2,000", time: "6hr" },
    { title: "Gaming Shorts Required", price: "₹800", time: "2hr" },
  ];
  return (
    <div className={styles.mockProjects}>
      {items.map((p) => (
        <div key={p.title} className={styles.mockProjectRow}>
          <p className={styles.mockProjectTitle}>{p.title}</p>
          <p className={styles.mockProjectMeta}>{p.price} · {p.time}</p>
        </div>
      ))}
    </div>
  );
}

function EarnMockup() {
  return (
    <div className={styles.mockEarn}>
      <p className={styles.mockLabel}>This month</p>
      <div className={styles.mockEarnAmount}>
        <span className={styles.mockEarnValue}>₹48,250</span>
        <span className={styles.mockEarnBadge}>+32%</span>
      </div>
      <div className={styles.mockEarnChart}>
        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
          <div key={i} className={styles.mockEarnBar} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function StepVisual({ type }: { type: string }) {
  switch (type) {
    case "brief":
      return <BriefMockup />;
    case "match":
      return <MatchMockup />;
    case "deliver":
      return <DeliverMockup />;
    case "portfolio":
      return <PortfolioMockup />;
    case "projects":
      return <ProjectsMockup />;
    case "earn":
      return <EarnMockup />;
    default:
      return null;
  }
}

function FlowStep({
  step,
  accent,
}: {
  step: (typeof CREATOR_STEPS)[number] | (typeof EDITOR_STEPS)[number];
  accent: "violet" | "cyan";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className={accent === "violet" ? styles.stepViolet : styles.stepCyan}
    >
      <span className={accent === "violet" ? styles.stepNumViolet : styles.stepNumCyan}>{step.num}</span>
      <h4 className={styles.stepTitle}>{step.title}</h4>
      <p className={styles.stepDesc}>{step.desc}</p>
      <StepVisual type={step.visual} />
    </motion.div>
  );
}

export function LandingHowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className={styles.header}
        >
          <span className={styles.badge}>
            How RentaEditor Works
          </span>
          <h2 className={styles.title}>
            From raw clips to{" "}
            <span className={styles.gradientTitle}>
              viral content
            </span>{" "}
            — in minutes
          </h2>
          <p className={styles.subtitle}>
            Connect creators with skilled mobile editors through one seamless flow.
          </p>
        </motion.div>

        <div className={styles.flowGrid}>
          <div>
            <div className={styles.flowLabel}>
              <span className={styles.flowDotViolet} />
              <span className={styles.flowLabelTextViolet}>Creator Flow</span>
            </div>
            <div className={styles.steps}>
              {CREATOR_STEPS.map((step) => (
                <FlowStep key={step.num} step={step} accent="violet" />
              ))}
            </div>
          </div>

          <div className={styles.hub}>
            <div className={styles.hubGlow} />
            <div className={styles.hubInner}>
              <Radio size={32} className={styles.hubIcon} />
            </div>
            <p className={styles.hubTitle}>
              RentaEditor Hub
            </p>
            <p className={styles.hubDesc}>
              Creators save time. Editors get opportunities.
            </p>
          </div>

          <div>
            <div className={styles.flowLabelEditor}>
              <span className={styles.flowLabelTextCyan}>Editor Flow</span>
              <span className={styles.flowDotCyan} />
            </div>
            <div className={styles.steps}>
              {EDITOR_STEPS.map((step) => (
                <FlowStep key={step.num} step={step} accent="cyan" />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.mobileHub}>
          <div className={styles.mobileHubLineLeft} />
          <div className={styles.mobileHubPill}>
            <Sparkles size={14} className={styles.mobileHubIcon} />
            <span className={styles.mobileHubText}>RentaEditor Hub</span>
          </div>
          <div className={styles.mobileHubLineRight} />
        </div>
      </div>
    </section>
  );
}
