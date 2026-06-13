"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/badge";
import {
  useEditorsQuery,
  useFavoritesQuery,
} from "@/features/editors/hooks/use-editors";
import { useRoleNotifications } from "@/features/notifications/hooks/use-role-notifications";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Briefcase,
  Heart,
  IndianRupee,
  Loader2,
  Plus,
  Search,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import styles from "./creator-dashboard.module.scss";

export function CreatorDashboard() {
  const { user } = useAuth();
  const { data: projects = [], isLoading } = useProjectsQuery({ mine: true });
  const { data: allEditors = [] } = useEditorsQuery();
  const { data: favoriteIds = [] } = useFavoritesQuery();
  const { notifications, markRead, unreadCount } = useRoleNotifications();

  const stats = useMemo(() => {
    const activeCount = projects.filter(
      (p) =>
        p.status === "active" ||
        p.status === "pending" ||
        p.status === "delivered"
    ).length;
    const completedCount = projects.filter((p) => p.status === "completed").length;
    const totalSpent = projects
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + (p.agreedBudget ?? p.budget), 0);
    return {
      activeCount,
      completedCount,
      totalSpent,
      favoritesCount: favoriteIds.length,
    };
  }, [projects, favoriteIds]);

  const favoriteEditors = allEditors
    .filter((e) => favoriteIds.includes(e.id))
    .slice(0, 3);

  const active = projects.filter(
    (p) =>
      p.status === "active" ||
      p.status === "pending" ||
      p.status === "delivered"
  );

  const firstName = user?.name?.split(" ")[0] ?? "Creator";

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading dashboard…
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.welcome}>
        <div className={styles.welcomeGlow} />
        <div className={styles.welcomeInner}>
          <div>
            <p className={styles.welcomeEyebrow}>Creator dashboard</p>
            <h1 className={styles.welcomeTitle}>
              Welcome back, {firstName}
            </h1>
            <p className={styles.welcomeSubtitle}>
              Post briefs, hire editors, and release payments when deliveries look
              good.
            </p>
          </div>
          <div className={styles.quickActions}>
            <Link href="/creator/post">
              <Button className={styles.quickBtnPrimary}>
                <Plus size={16} /> Post a project
              </Button>
            </Link>
            <Link href="/creator/editors">
              <Button variant="outline" className={styles.quickBtnSecondary}>
                <Search size={16} /> Browse editors
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.statsGrid}>
        <StatCard
          label="Active projects"
          value={String(stats.activeCount)}
          icon={Briefcase}
        />
        <StatCard
          label="Total spent"
          value={`₹${stats.totalSpent.toLocaleString("en-IN")}`}
          icon={IndianRupee}
          trend="Completed projects"
        />
        <StatCard
          label="Favorite editors"
          value={String(stats.favoritesCount)}
          icon={Heart}
        />
        <StatCard
          label="Completed"
          value={String(stats.completedCount)}
          icon={Users}
        />
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainCol}>
          <Card glass className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h2 className={styles.panelTitle}>Active projects</h2>
                <p className={styles.panelHint}>
                  Track proposals, escrow, and deliveries in one place.
                </p>
              </div>
              <Link href="/creator/projects" className={styles.viewAllLink}>
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {active.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>
                  <Briefcase size={22} />
                </div>
                <p className={styles.emptyTitle}>No active projects yet</p>
                <p className={styles.emptyHint}>
                  Post your first brief and editors will start sending proposals.
                </p>
                <Link href="/creator/post">
                  <Button className={styles.emptyBtn}>
                    <Plus size={16} /> Post your first brief
                  </Button>
                </Link>
              </div>
            ) : (
              <div className={styles.projectList}>
                {active.slice(0, 5).map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link href={`/creator/projects/${project.id}`}>
                      <div className={styles.projectRow}>
                        <div className={styles.projectInfo}>
                          <p className={styles.projectTitle}>{project.title}</p>
                          <p className={styles.projectMeta}>
                            {project.niche} · ₹
                            {(project.agreedBudget ?? project.budget).toLocaleString(
                              "en-IN"
                            )}{" "}
                            · Due {project.deadline}
                          </p>
                        </div>
                        <StatusBadge
                          label={project.status}
                          variant={
                            project.status === "delivered"
                              ? "success"
                              : project.status === "pending"
                                ? "warning"
                                : "purple"
                          }
                        />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>

          {favoriteEditors.length > 0 && (
            <section className={styles.favoritesSection}>
              <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Favorite editors</h2>
                <Link href="/creator/favorites" className={styles.viewAllLink}>
                  See all <ArrowRight size={14} />
                </Link>
              </div>
              <div className={styles.favoritesGrid}>
                {favoriteEditors.map((editor, i) => (
                  <EditorCard key={editor.id} editor={editor} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>

        <Card glass className={styles.notificationsPanel}>
          <div className={styles.panelHeader}>
            <div className={styles.notificationsTitleRow}>
              <Bell size={18} className={styles.notificationsIcon} />
              <h2 className={styles.panelTitle}>Notifications</h2>
              {unreadCount > 0 && (
                <span className={styles.unreadBadge}>{unreadCount}</span>
              )}
            </div>
            <Link
              href="/creator/notifications"
              className={styles.viewAllLink}
            >
              See all
            </Link>
          </div>

          {notifications.length === 0 ? (
            <div className={styles.notificationsEmpty}>
              <p>You&apos;re all caught up.</p>
              <p className={styles.notificationsEmptyHint}>
                Updates about proposals, deliveries, and payments appear here.
              </p>
            </div>
          ) : (
            <ul className={styles.notificationList}>
              {notifications.slice(0, 6).map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    className={cn(
                      styles.notificationItem,
                      !n.read && styles.notificationUnread
                    )}
                    onClick={() => markRead(n.id)}
                  >
                    <p className={styles.notificationTitle}>{n.title}</p>
                    <p className={styles.notificationMessage}>{n.message}</p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
