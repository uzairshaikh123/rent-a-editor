"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/badge";
import { MOCK_EDITORS } from "@/lib/mock/editors";
import {
  getCreatorNotifications,
  getCreatorProjects,
  getCreatorStats,
  getFavoriteEditorIds,
  markCreatorNotificationRead,
} from "@/lib/storage/creator";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Heart,
  IndianRupee,
  Plus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Notification, Project } from "@/types";
import styles from "./creator-dashboard.module.scss";

export function CreatorDashboard() {
  const { user } = useAuth();
  const stats = getCreatorStats();
  const [projects] = useState<Project[]>(() => getCreatorProjects());
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    getCreatorNotifications()
  );
  const favoriteEditors = MOCK_EDITORS.filter((e) =>
    getFavoriteEditorIds().includes(e.id)
  ).slice(0, 3);

  const active = projects.filter(
    (p) => p.status === "active" || p.status === "pending" || p.status === "delivered"
  );

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <p className={styles.greeting}>
            Hey {user?.name?.split(" ")[0] ?? "Creator"} 👋
          </p>
          <p className={styles.subtitle}>
            Manage projects, hire editors, and review deliveries.
          </p>
        </div>
        <Link href="/creator/post" className={styles.postLink}>
          <Button className={styles.postBtn}>
            <Plus size={16} /> Post a project
          </Button>
        </Link>
      </div>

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
          trend="Lifetime"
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
          <section>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Active projects</h2>
              <Link href="/creator/projects" className={styles.viewAllLink}>
                View all
              </Link>
            </div>
            {active.length === 0 ? (
              <Card className={styles.emptyCard}>
                No active projects.{" "}
                <Link href="/creator/post" className={styles.emptyLink}>
                  Post your first brief
                </Link>
              </Card>
            ) : (
              <div className={styles.projectList}>
                {active.slice(0, 4).map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link href="/creator/projects">
                      <Card hover className={styles.projectCard}>
                        <div className={styles.projectInfo}>
                          <p className={styles.projectTitle}>{project.title}</p>
                          <p className={styles.projectMeta}>
                            ₹{project.budget} · Due {project.deadline}
                          </p>
                        </div>
                        <StatusBadge
                          label={project.status}
                          variant={
                            project.status === "delivered" ? "success" : "purple"
                          }
                        />
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {favoriteEditors.length > 0 && (
            <section>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Favorite editors</h2>
                <Link href="/creator/favorites" className={styles.viewAllLink}>
                  See all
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

        <section>
          <h2 className={styles.sectionTitle}>Notifications</h2>
          <div className={styles.projectList}>
            {notifications.map((n) => (
              <Card
                key={n.id}
                className={cn(
                  styles.notificationCard,
                  !n.read && styles.notificationUnread
                )}
                onClick={() => {
                  markCreatorNotificationRead(n.id);
                  setNotifications(getCreatorNotifications());
                }}
              >
                <p className={styles.notificationTitle}>{n.title}</p>
                <p className={styles.notificationMessage}>
                  {n.message}
                </p>
              </Card>
            ))}
          </div>
          <Link href="/creator/editors" className={styles.browseEditorsLink}>
            <Button variant="outline" className={styles.browseBtn}>
              Browse editors <ArrowRight size={16} />
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
