"use client";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/marketing-navbar";
import { PageGlow } from "@/components/marketing/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getEditorProfile } from "@/lib/mock/editor-profiles";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Clock,
  ExternalLink,
  Heart,
  IndianRupee,
  MapPin,
  MessageCircle,
  Play,
  Share2,
  Star,
  Video,
  Zap,
  BadgeCheck,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./editor-public-profile.module.scss";

type Tab = "portfolio" | "reviews" | "pricing" | "about";

function RatingBar({ stars, count, total }: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className={styles.ratingBar}>
      <span className={styles.ratingBarStars}>{stars}</span>
      <Star size={12} className={styles.ratingBarStar} />
      <div className={styles.ratingBarTrack}>
        <div
          className={styles.ratingBarFill}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={styles.ratingBarCount}>{count}</span>
    </div>
  );
}

export function EditorPublicProfile({ editorId }: { editorId: string }) {
  const editor = getEditorProfile(editorId);
  const [tab, setTab] = useState<Tab>("portfolio");
  const [saved, setSaved] = useState(false);

  if (!editor) {
    return (
      <div className={styles.notFound}>
        <p className={styles.notFoundText}>
          Editor not found.{" "}
          <Link href="/editors" className={styles.notFoundLink}>
            Browse editors
          </Link>
        </p>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "portfolio", label: "Portfolio" },
    { key: "reviews", label: `Reviews (${editor.reviews})` },
    { key: "pricing", label: "Pricing" },
    { key: "about", label: "About" },
  ];

  return (
    <div className={styles.page}>
      <PageGlow />
      <MarketingNavbar />

      <section className={styles.hero}>
        <div className={styles.heroGradient} />
        <div
          className={styles.heroOverlay}
          style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, rgba(139,92,246,0.35), transparent 50%), radial-gradient(circle at 80% 20%, rgba(59,130,246,0.2), transparent 45%)`,
          }}
        />

        <div className={styles.heroContainer}>
          <Link href="/editors" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to editors
          </Link>

          <div className={styles.profileRow}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.profileMain}
            >
              <div className={styles.avatarWrap}>
                <div className={styles.avatar}>
                  {editor.avatar}
                </div>
                {editor.online && (
                  <span className={styles.onlineDot}>
                    <span className={styles.srOnly}>Online</span>
                  </span>
                )}
              </div>

              <div className={styles.profileInfo}>
                <div className={styles.nameRow}>
                  <h1 className={styles.name}>
                    {editor.name}
                  </h1>
                  <Badge type={editor.badge} />
                  {editor.badge === "verified" && (
                    <span className={styles.idVerified}>
                      <BadgeCheck size={14} /> ID verified
                    </span>
                  )}
                </div>
                <p className={styles.tagline}>{editor.tagline}</p>
                <div className={styles.metaRow}>
                  <span className={styles.metaItem}>
                    <Star size={16} className={styles.ratingStar} />
                    <strong className={styles.ratingValue}>{editor.rating}</strong>
                    <span>({editor.reviews} reviews)</span>
                  </span>
                  <span className={styles.metaItem}>
                    <MapPin size={14} /> {editor.location}
                  </span>
                  <span className={styles.metaItem}>
                    <Clock size={14} /> Responds {editor.responseTime}
                  </span>
                </div>
                <div className={styles.niches}>
                  {editor.niches.map((n) => (
                    <span key={n} className={styles.nicheTag}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={styles.actions}
            >
              <Link href={`/login?redirect=/creator/chat`} className={styles.actionLink}>
                <Button className={styles.actionBtn} size="lg">
                  <MessageCircle size={18} /> Message
                </Button>
              </Link>
              <Link href="/creator/post" className={styles.actionLink}>
                <Button variant="outline" className={styles.actionBtn} size="lg">
                  Hire from ₹{editor.price}
                </Button>
              </Link>
              <button
                type="button"
                onClick={() => setSaved(!saved)}
                className={cn(
                  styles.saveBtn,
                  saved ? styles.saveBtnActive : styles.saveBtnInactive
                )}
                aria-label="Save editor"
              >
                <Heart size={20} className={saved ? styles.saveIconFilled : undefined} />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className={styles.quickStats}
          >
            {[
              { icon: IndianRupee, label: "From", value: `₹${editor.price}` },
              { icon: Clock, label: "Delivery", value: editor.deliveryTime },
              { icon: Zap, label: "Projects", value: String(editor.completedProjects) },
              { icon: RotateCcw, label: "Revisions", value: "1–3 included" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className={styles.statCard}>
                <Icon size={18} className={styles.statIcon} />
                <p className={styles.statValue}>{value}</p>
                <p className={styles.statLabel}>{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.contentGrid}>
          <div className={styles.mainCol}>
            <div className={styles.tabs}>
              {tabs.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={cn(
                    styles.tab,
                    tab === key ? styles.tabActive : styles.tabInactive
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "portfolio" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={styles.portfolioGrid}
              >
                {editor.samples.map((sample) => (
                  <div key={sample.id} className={styles.portfolioItem}>
                    <div
                      className={cn(styles.portfolioThumb, sample.gradient)}
                    />
                    <div className={styles.portfolioOverlay}>
                      <div className={styles.playWrap}>
                        <span className={styles.playBtn}>
                          <Play size={22} className={styles.playIcon} />
                        </span>
                      </div>
                      <p className={styles.sampleTitle}>{sample.title}</p>
                      <p className={styles.sampleMeta}>
                        {sample.platform}
                        {sample.views && ` · ${sample.views} views`}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === "reviews" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={styles.reviewsList}>
                {editor.reviewsList.map((review) => (
                  <Card key={review.id} glass>
                    <div className={styles.reviewHeader}>
                      <div>
                        <p className={styles.reviewAuthor}>{review.author}</p>
                        <p className={styles.reviewMeta}>
                          {review.role} · {review.projectType}
                        </p>
                      </div>
                      <div className={styles.reviewStars}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < review.rating ? styles.starFilled : styles.starEmpty
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <p className={styles.reviewText}>
                      &ldquo;{review.text}&rdquo;
                    </p>
                    <p className={styles.reviewDate}>
                      {new Date(review.date).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </Card>
                ))}
              </motion.div>
            )}

            {tab === "pricing" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={styles.pricingGrid}
              >
                {editor.packages.map((pkg) => (
                  <Card
                    key={pkg.name}
                    glass
                    className={cn(pkg.popular && styles.packagePopular)}
                  >
                    {pkg.popular && (
                      <span className={styles.popularBadge}>
                        Popular
                      </span>
                    )}
                    <h3 className={styles.packageName}>{pkg.name}</h3>
                    <p className={styles.packagePrice}>
                      ₹{pkg.price.toLocaleString("en-IN")}
                    </p>
                    <p className={styles.packageDesc}>{pkg.description}</p>
                    <ul className={styles.packageFeatures}>
                      <li className={styles.packageFeature}>
                        <Check size={14} className={styles.featureCheck} />
                        Delivery: {pkg.delivery}
                      </li>
                      <li className={styles.packageFeature}>
                        <Check size={14} className={styles.featureCheck} />
                        {pkg.revisions} revision{pkg.revisions !== 1 ? "s" : ""}
                      </li>
                    </ul>
                    <Link href="/creator/post" className={styles.packageLink}>
                      <Button
                        variant={pkg.popular ? "primary" : "outline"}
                        className={styles.fullWidth}
                        size="sm"
                      >
                        Book package
                      </Button>
                    </Link>
                  </Card>
                ))}
              </motion.div>
            )}

            {tab === "about" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card glass>
                  <h3 className={styles.aboutTitle}>About {editor.name.split(" ")[0]}</h3>
                  <p className={styles.aboutBio}>{editor.bio}</p>
                  <div className={styles.aboutGrid}>
                    <div>
                      <p className={styles.aboutLabel}>
                        Languages
                      </p>
                      <p className={styles.aboutValue}>{editor.languages.join(" · ")}</p>
                    </div>
                    <div>
                      <p className={styles.aboutLabel}>
                        Member since
                      </p>
                      <p className={styles.aboutValue}>{editor.joinedDate}</p>
                    </div>
                  </div>
                  <div className={styles.aboutSkillsSection}>
                    <p className={styles.skillsLabel}>
                      Tools & skills
                    </p>
                    <div className={styles.skills}>
                      {editor.skills.map((s) => (
                        <span key={s} className={styles.skillTag}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          <aside className={styles.sidebar}>
            <Card glass className={styles.bookCard}>
              <div className={styles.bookHeader}>
                <p className={styles.bookTitle}>Book this editor</p>
                <p className={styles.bookPrice}>
                  From ₹{editor.price}
                  <span className={styles.bookPriceUnit}> / reel</span>
                </p>
              </div>
              <div className={styles.bookBody}>
                <div className={styles.bookRow}>
                  <span className={styles.bookLabel}>Avg. delivery</span>
                  <span className={styles.bookValue}>{editor.deliveryTime}</span>
                </div>
                <div className={styles.bookRow}>
                  <span className={styles.bookLabel}>Response time</span>
                  <span className={styles.bookValueEmerald}>{editor.responseTime}</span>
                </div>
                <div className={styles.bookRow}>
                  <span className={styles.bookLabel}>Status</span>
                  <span className={editor.online ? styles.statusOnline : styles.statusOffline}>
                    {editor.online ? "● Online now" : "Offline"}
                  </span>
                </div>
                <Link href={`/login?redirect=/creator/chat`}>
                  <Button className={styles.fullWidthGap}>
                    <MessageCircle size={16} /> Send message
                  </Button>
                </Link>
                <Link href="/creator/post">
                  <Button variant="outline" className={styles.fullWidth}>
                    Post a project brief
                  </Button>
                </Link>
              </div>
            </Card>

            <Card glass>
              <p className={styles.sidebarTitle}>Rating breakdown</p>
              <div className={styles.ratingBreakdown}>
                {([5, 4, 3, 2, 1] as const).map((stars) => (
                  <RatingBar
                    key={stars}
                    stars={stars}
                    count={editor.ratingBreakdown[stars]}
                    total={editor.reviews}
                  />
                ))}
              </div>
            </Card>

            <Card glass>
              <p className={styles.sidebarTitle}>Social & portfolio</p>
              <div className={styles.socialLinks}>
                {editor.social.youtube && (
                  <a
                    href={editor.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <Video size={18} className={styles.socialIconYoutube} />
                    YouTube
                    <ExternalLink size={14} className={styles.externalIcon} />
                  </a>
                )}
                {editor.social.instagram && (
                  <a
                    href={editor.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <Share2 size={18} className={styles.socialIconInstagram} />
                    Instagram
                    <ExternalLink size={14} className={styles.externalIcon} />
                  </a>
                )}
                {editor.social.twitter && (
                  <a
                    href={editor.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <Share2 size={18} />
                    Twitter / X
                    <ExternalLink size={14} className={styles.externalIcon} />
                  </a>
                )}
              </div>
            </Card>

            <Card glass className={styles.trustCard}>
              <p className={styles.trustTitle}>Trusted by creators</p>
              <p className={styles.trustDesc}>
                Payments held until you approve delivery. Verified editors only on RentaEditor.
              </p>
            </Card>
          </aside>
        </div>
      </div>

      <MarketingFooter />
    </div>
  );
}
