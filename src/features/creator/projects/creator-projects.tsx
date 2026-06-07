"use client";

import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectBudgetDisplay } from "@/features/projects/components/project-budget-display";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import type { ProjectStatus } from "@/types";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Clock,
  IndianRupee,
  Loader2,
  Monitor,
  Plus,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./creator-projects.module.scss";

const TABS: { key: ProjectStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "available", label: "Open" },
  { key: "pending", label: "Pending" },
  { key: "active", label: "Active" },
  { key: "delivered", label: "Delivered" },
  { key: "completed", label: "Completed" },
];

const STATUS_PROGRESS: Record<ProjectStatus, number> = {
  available: 15,
  pending: 30,
  active: 55,
  delivered: 80,
  completed: 100,
  rejected: 0,
};

export function CreatorProjects() {
  const [tab, setTab] = useState<ProjectStatus | "all">("all");
  const { data: projects = [], isLoading } = useProjectsQuery({ mine: true });

  const filtered = useMemo(() => {
    if (tab === "all") return projects;
    return projects.filter((p) => p.status === tab);
  }, [projects, tab]);

  const stats = useMemo(() => {
    const active = projects.filter(
      (p) => p.status === "active" || p.status === "pending"
    ).length;
    const awaiting = projects.filter((p) => p.status === "delivered").length;
    const done = projects.filter((p) => p.status === "completed").length;
    return { total: projects.length, active, awaiting, done };
  }, [projects]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const p of projects) {
      counts[p.status] = (counts[p.status] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  return (
    <div>
      <PageHeader
        title="My projects"
        description="Track briefs you've posted, monitor progress, and review deliveries."
        action={
          <Link href="/creator/post">
            <Button className={styles.newProjectBtn}>
              <Plus size={16} /> New project
            </Button>
          </Link>
        }
      />

      <div className={styles.statsRow}>
        <div className={styles.statChip}>
          <Briefcase size={16} />
          <span>{stats.total} total</span>
        </div>
        <div className={styles.statChip}>
          <Clock size={16} />
          <span>{stats.active} in progress</span>
        </div>
        <div className={cn(styles.statChip, stats.awaiting > 0 && styles.statChipHighlight)}>
          <Sparkles size={16} />
          <span>{stats.awaiting} awaiting review</span>
        </div>
        <div className={styles.statChip}>
          <IndianRupee size={16} />
          <span>{stats.done} completed</span>
        </div>
      </div>

      <div className={styles.tabsScroll}>
        <div className={styles.tabs}>
          {TABS.map(({ key, label }) => (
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
              {(tabCounts[key] ?? 0) > 0 && (
                <span className={styles.tabCount}>{tabCounts[key]}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 size={18} className={styles.spinner} />
          Loading projects…
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No projects yet"
          description="Post a project brief and verified editors will start applying."
          action={
            <Link href="/creator/post">
              <Button>Post project</Button>
            </Link>
          }
        />
      ) : (
        <div className={styles.grid}>
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link href={`/creator/projects/${project.id}`}>
              <Card hover glass className={styles.projectCard}>
                <div className={styles.cardTop}>
                  <StatusBadge label={project.niche} variant="purple" />
                  <StatusBadge
                    label={project.status}
                    variant={
                      project.status === "completed"
                        ? "success"
                        : project.status === "delivered"
                          ? "warning"
                          : project.status === "active"
                            ? "purple"
                            : "default"
                    }
                  />
                </div>

                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>

                <div className={styles.progressWrap}>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{ width: `${STATUS_PROGRESS[project.status]}%` }}
                    />
                  </div>
                  <span className={styles.progressLabel}>
                    {STATUS_PROGRESS[project.status]}% complete
                  </span>
                </div>

                <div className={styles.metaGrid}>
                  <span className={styles.metaItem}>
                    <Calendar size={13} />
                    {project.deadline}
                  </span>
                  <span className={styles.metaItem}>
                    <Monitor size={13} />
                    {project.platform}
                  </span>
                  {(project.videoCount != null || project.revisionsAllowed != null) && (
                    <span className={styles.metaItem}>
                      {project.videoCount != null && (
                        <>
                          {project.videoCount} clip
                          {project.videoCount !== 1 ? "s" : ""}
                        </>
                      )}
                      {project.videoCount != null &&
                        project.revisionsAllowed != null &&
                        " · "}
                      {project.revisionsAllowed != null && (
                        <>
                          {project.revisionsAllowed >= 99
                            ? "Unlimited revisions"
                            : `${project.revisionsAllowed} revisions`}
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className={styles.cardFooter}>
                  <ProjectBudgetDisplay project={project} variant="card" />
                  {project.status === "delivered" ? (
                    <span className={styles.statusHint}>Awaiting your review</span>
                  ) : project.status === "pending" ? (
                    <span className={styles.pendingHint}>Proposal to review</span>
                  ) : (
                    <span className={styles.viewHint}>View details →</span>
                  )}
                </div>
              </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
