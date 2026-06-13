"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { LandingHashScroll } from "@/components/marketing/landing-hash-scroll";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/marketing-navbar";
import { PageGlow, Section } from "@/components/marketing/section";
import { staggerContainer, staggerItem } from "@/components/marketing/scroll-reveal";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { EDITOR_CATEGORIES, MOCK_EDITORS } from "@/lib/mock/editors";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { LandingDashboardPreview } from "./landing-dashboard-preview";
import { LandingFeaturesBento } from "./landing-features-bento";
import { LandingHowItWorks } from "./landing-how-it-works";
import { LandingProductFeatures } from "./landing-product-features";
import { LandingTrustSafety } from "./landing-trust-safety";
import { LandingWaitlist } from "./landing-waitlist";
import { LandingWhyNow } from "./landing-why-now";
import { LANDING_VISIBILITY } from "./landing-visibility";
import styles from "./landing-page.module.scss";

const TESTIMONIALS = [
  {
    name: "Aanya Kapoor",
    role: "Podcast Creator",
    text: "Found an editor in 10 minutes. My Reels went from 2K to 50K views.",
    avatar: "AK",
  },
  {
    name: "Rohan Verma",
    role: "Gaming YouTuber",
    text: "RentaEditor editors understand gaming pacing. Best ₹750 I've spent.",
    avatar: "RV",
  },
  {
    name: "Priya Nair",
    role: "Brand Creator",
    text: "Verified badge gives me confidence. Delivery was faster than promised.",
    avatar: "PN",
  },
];

const FAQS = [
  {
    q: "How does verification work?",
    a: "Editors complete a 5-step process including portfolio review and a skill test. Approved editors get a verified badge.",
  },
  {
    q: "What platforms do you support?",
    a: "Reels, Shorts, TikTok, YouTube, podcasts, and long-form — all optimized for mobile-first editing.",
  },
  {
    q: "Can I request revisions?",
    a: "Yes. Every project includes at least one revision. You can request more based on your agreement with the editor.",
  },
  {
    q: "How do payments work?",
    a: "Payments are held in PayU escrow until you approve the delivery. Funds are only released to the editor after you verify the final edit.",
  },
  {
    q: "How do editor proposals work?",
    a: "Creators post a project with a budget. Editors submit proposals with their rate and timeline. You pick the best fit before paying into escrow.",
  },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className={styles.page}>
      <PageGlow />
      <LandingHashScroll />
      <MarketingNavbar />

      <section id="home" className={styles.hero}>
        <div className={styles.heroContainer}>
          {LANDING_VISIBILITY.heroLiveBadge ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.liveBadge}
            >
              <span className={styles.liveDot} />
              <CountUp end={1200} format suffix="+ editors live now" duration={2} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.liveBadge}
            >
              <span className={styles.liveDot} />
              Marketplace for video editors
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={styles.heroTitle}
          >
            Hire Verified Video Editors
            <br />
            <span className={styles.heroPrice}>Starting at ₹500</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={styles.heroDesc}
          >
            Post projects, receive proposals, pay through escrow, and approve deliveries — all
            in one platform built for Reels, Shorts, YouTube, and more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={styles.heroCta}
          >
            <Link href="/signup" className={styles.hireLink}>
              <Button size="lg" className={styles.hireBtn}>
                Get started <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/signup" className={styles.becomeLink}>
              Become an Editor
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className={styles.previewWrap}
        >
          <LandingDashboardPreview />
        </motion.div>
      </section>

      <LandingHowItWorks />
      <LandingProductFeatures />

      <div className={cn(!LANDING_VISIBILITY.legacyFeaturesBento && styles.hiddenSection)}>
        <LandingFeaturesBento />
      </div>

      <LandingTrustSafety />

      <div className={cn(!LANDING_VISIBILITY.whyNowStats && styles.hiddenSection)}>
        <LandingWhyNow />
      </div>

      <div className={cn(!LANDING_VISIBILITY.categories && styles.hiddenSection)}>
        <Section id="categories" badge="Categories" title="Find editors by niche">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className={styles.categoriesGrid}
          >
            {EDITOR_CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={staggerItem}>
                <Link href={`/editors?niche=${encodeURIComponent(cat.name.split(" ")[0])}`}>
                  <div className={styles.categoryCard}>
                    <span className={styles.categoryIcon}>{cat.icon}</span>
                    <div>
                      <p className={styles.categoryName}>{cat.name}</p>
                      <p className={styles.categoryCount}>
                        <CountUp end={cat.count} suffix="+ editors" duration={1.8} />
                      </p>
                    </div>
                    <ArrowRight className={styles.categoryArrow} size={18} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </Section>
      </div>

      <div className={cn(!LANDING_VISIBILITY.featuredEditors && styles.hiddenSection)}>
        <Section
          id="featured-editors"
          badge="Top talent"
          title="Featured editors"
          description="Hand-picked verified editors with standout portfolios and ratings."
        >
          <div className={styles.editorsGrid}>
            {MOCK_EDITORS.slice(0, 6).map((editor, i) => (
              <EditorCard key={editor.id} editor={editor} index={i} />
            ))}
          </div>
          <div className={styles.viewAll}>
            <Link href="/editors">
              <Button variant="outline" size="lg" className={styles.viewAllBtn}>
                View all editors <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </Section>
      </div>

      <div className={cn(!LANDING_VISIBILITY.testimonials && styles.hiddenSection)}>
        <Section id="testimonials" badge="Love" title="Creators & editors love RentaEditor">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={styles.testimonialsGrid}
          >
            {TESTIMONIALS.map((t) => (
              <motion.blockquote
                key={t.name}
                variants={staggerItem}
                className={styles.testimonial}
              >
                <div className={styles.stars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className={styles.star} />
                  ))}
                </div>
                <p className={styles.quote}>&ldquo;{t.text}&rdquo;</p>
                <footer className={styles.testimonialFooter}>
                  <div className={styles.testimonialAvatar}>{t.avatar}</div>
                  <div>
                    <p className={styles.testimonialName}>{t.name}</p>
                    <p className={styles.testimonialRole}>{t.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </motion.div>
        </Section>
      </div>

      <Section id="faq" badge="FAQ" title="Questions? We've got answers.">
        <div className={styles.faqList}>
          {FAQS.map((faq, i) => (
            <div key={faq.q} className={styles.faqItem}>
              <button
                type="button"
                className={styles.faqButton}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                {faq.q}
                <ChevronDown
                  size={18}
                  className={cn(styles.faqChevron, openFaq === i && styles.faqChevronOpen)}
                />
              </button>
              {openFaq === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className={styles.faqAnswer}
                >
                  {faq.a}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <LandingWaitlist />
      <MarketingFooter />
    </div>
  );
}
