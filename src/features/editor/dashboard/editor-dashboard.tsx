"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/badge";
import { editorPayoutsApi } from "@/features/editor/api/editor-payouts.api";
import { useEditorOnboardingQuery } from "@/features/editor/hooks/use-editor-onboarding";
import { isEditorVerified } from "@/features/editor/hooks/use-editor-verification-status";
import { SampleVideoDownload } from "@/features/editor/verification/sample-video-download";
import { SKILL_TEST_INSTRUCTIONS } from "@/features/editor/verification/verification.constants";
import { useRoleNotifications } from "@/features/notifications/hooks/use-role-notifications";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { getBankAccounts } from "@/lib/storage/editor";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Briefcase,
  Clock,
  IndianRupee,
  Landmark,
  Loader2,
  Lock,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import styles from "./editor-dashboard.module.scss";

export function EditorDashboard() {
  const { user } = useAuth();
  const onboarding = useEditorOnboardingQuery();
  const profile = onboarding.data;
  const verified = isEditorVerified(profile?.verification?.status);
  const pendingReview = profile?.verification?.status === "pending_review";

  const { data: projects = [], isLoading: projectsLoading } = useProjectsQuery(
    {},
    { enabled: verified }
  );
  const { data: marketplace = [] } = useProjectsQuery(
    { marketplace: true },
    { enabled: verified }
  );

  const { data: payouts } = useQuery({
    queryKey: ["editor", "payouts"],
    queryFn: () => editorPayoutsApi.getPayouts(),
    enabled: verified,
  });
  const { notifications, markRead } = useRoleNotifications();

  const bankAccounts = getBankAccounts();
  const bankConnected = bankAccounts.length > 0;
  const hasBackup = bankAccounts.length > 1;

  const active = projects.filter((p) => p.status === "active");
  const pending = projects.filter((p) => p.status === "pending");
  const available = marketplace.filter((p) => p.status === "available");

  const totalEarnings = payouts?.totalEarnings ?? profile?.totalEarnings ?? 0;
  const completedProjects = useMemo(
    () => projects.filter((p) => p.status === "completed").length,
    [projects]
  );

  if (onboarding.isLoading || (verified && projectsLoading)) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading dashboard…
      </div>
    );
  }

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <p className={styles.greeting}>
            Welcome back, {user?.name?.split(" ")[0] ?? "Editor"} 👋
          </p>
          <p className={styles.subtitle}>
            {verified
              ? "Here's what's happening with your editing studio today."
              : "Complete verification to start browsing projects and earning."}
          </p>
        </div>
        {verified && (
          <Link href="/editor/projects" className={styles.browseLink}>
            <Button className={styles.browseBtn}>
              Browse projects <ArrowRight size={16} />
            </Button>
          </Link>
        )}
      </div>

      <div className={styles.badgeRow}>
        {profile?.badge && <Badge type={profile.badge} />}
        <span className={styles.ratingRow}>
          <Star size={14} className={styles.ratingStar} />
          {profile?.rating ?? 0} rating
        </span>
      </div>

      {!verified && (
        <>
          <div className={styles.verificationBanner}>
            <div className={styles.verificationBannerIcon}>
              {pendingReview ? <Clock size={20} /> : <Lock size={20} />}
            </div>
            <div className={styles.verificationBannerBody}>
              <p className={styles.verificationBannerTitle}>
                {pendingReview
                  ? "Verification under review"
                  : "Complete verification to unlock your studio"}
              </p>
              <p className={styles.verificationBannerText}>
                {pendingReview
                  ? "Projects, deliveries, earnings, and messages unlock after approval — usually within 48 hours."
                  : "Projects, deliveries, earnings, and messages stay locked until you're verified."}
              </p>
              {!pendingReview && (
                <Link href="/verification">
                  <Button size="sm" className={styles.verifyCta}>
                    <ShieldCheck size={16} />
                    Go to verification
                  </Button>
                </Link>
              )}
            </div>
            {!pendingReview && (
              <Link href="/verification" className={styles.verificationBannerCta}>
                Verify →
              </Link>
            )}
          </div>

          {!pendingReview && (
            <div className={styles.unverifiedActions}>
              <SampleVideoDownload />
              <Card className={styles.instructionsCard}>
                <p className={styles.instructionsTitle}>How to complete your skill test</p>
                <ol className={styles.instructionsList}>
                  {SKILL_TEST_INSTRUCTIONS.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </Card>
            </div>
          )}
        </>
      )}

      {verified && bankConnected && !hasBackup && (
        <Link href="/editor/payouts" className={styles.payoutBannerSoft}>
          <Landmark size={16} />
          <p className={styles.payoutBannerText}>
            Add a <strong>backup bank account</strong> — used automatically if your
            primary payout fails.
          </p>
          <span className={styles.payoutBannerCta}>Add backup →</span>
        </Link>
      )}

      {verified && !bankConnected && (
        <Link href="/editor/payouts" className={styles.payoutBanner}>
          <Landmark size={18} />
          <div>
            <p className={styles.payoutBannerTitle}>Connect your bank account</p>
            <p className={styles.payoutBannerText}>
              Add a primary account and optional backups so payouts aren&apos;t delayed
              by bank failures.
            </p>
          </div>
          <span className={styles.payoutBannerCta}>Set up →</span>
        </Link>
      )}

      {verified && (
        <>
          <div className={styles.statsGrid}>
            <StatCard
              label="Total earnings"
              value={`₹${totalEarnings.toLocaleString("en-IN")}`}
              icon={IndianRupee}
              trend="Released payouts"
            />
            <StatCard
              label="Active projects"
              value={String(active.length)}
              icon={Briefcase}
            />
            <StatCard
              label="Pending requests"
              value={String(pending.length)}
              icon={Clock}
            />
            <StatCard
              label="Completed"
              value={String(completedProjects)}
              icon={TrendingUp}
              trend="Lifetime"
            />
          </div>

          <div className={styles.contentGrid}>
            <div className={styles.mainCol}>
              <section>
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>Active projects</h2>
                  <Link href="/editor/projects" className={styles.viewAllLink}>
                    View all
                  </Link>
                </div>
                {active.length === 0 ? (
                  <Card className={styles.emptyCard}>
                    No active projects.{" "}
                    <Link href="/editor/projects" className={styles.emptyLink}>
                      Find work
                    </Link>
                  </Card>
                ) : (
                  <div className={styles.projectList}>
                    {active.map((project, i) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Link href={`/editor/projects/${project.id}`}>
                          <Card hover className={styles.projectCard}>
                            <div>
                              <p className={styles.projectTitle}>{project.title}</p>
                              <p className={styles.projectMeta}>
                                {project.creatorName} · Due {project.deadline}
                              </p>
                            </div>
                            <div className={styles.projectBudget}>
                              <p className={styles.budgetAmount}>
                                ₹{project.agreedBudget ?? project.budget}
                              </p>
                              <StatusBadge label="Active" variant="purple" />
                            </div>
                          </Card>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h2 className={styles.sectionTitle}>New on marketplace</h2>
                <div className={styles.marketplaceGrid}>
                  {available.slice(0, 4).map((project) => (
                    <Link key={project.id} href={`/editor/projects/${project.id}`}>
                      <Card hover glass className={styles.marketplaceCard}>
                        <StatusBadge
                          label={project.niche}
                          variant="default"
                          className={styles.marketplaceBadge}
                        />
                        <p className={styles.marketplaceTitle}>{project.title}</p>
                        <p className={styles.marketplaceBudget}>₹{project.budget}</p>
                      </Card>
                    </Link>
                  ))}
                </div>
              </section>
            </div>

            <section>
              <div className={styles.notificationsHeader}>
                <Bell size={18} className={styles.notificationsIcon} />
                <h2 className={styles.sectionTitle}>Notifications</h2>
              </div>
              <div className={styles.notificationList}>
                {notifications.length === 0 ? (
                  <Card className={styles.emptyCard}>No notifications yet.</Card>
                ) : (
                  notifications.slice(0, 6).map((n) => (
                    <Card
                      key={n.id}
                      className={cn(
                        styles.notificationCard,
                        !n.read && styles.notificationUnread
                      )}
                      onClick={() => markRead(n.id)}
                    >
                      <p className={styles.notificationTitle}>{n.title}</p>
                      <p className={styles.notificationMessage}>{n.message}</p>
                    </Card>
                  ))
                )}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
