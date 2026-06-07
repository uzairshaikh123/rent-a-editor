"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/badge";
import { ProjectBudgetDisplay } from "@/features/projects/components/project-budget-display";
import { useProjectsQuery } from "@/features/projects/hooks/use-projects";
import { cn } from "@/lib/utils/cn";
import type { ProjectStatus } from "@/types";
import { motion } from "framer-motion";
import {
  ArrowUpDown,
  Briefcase,
  Calendar,
  Clock,
  Filter,
  Loader2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./projects-marketplace.module.scss";

const TABS: { key: ProjectStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "pending", label: "Pending" },
  { key: "active", label: "Active" },
  { key: "delivered", label: "Delivered" },
];

const NICHES = [
  "All",
  "Gaming",
  "Podcast",
  "Travel",
  "Meme",
  "Commercial",
  "Fitness",
  "Music",
  "Shorts",
];

type SortKey = "newest" | "budget_high" | "deadline";

export function ProjectsMarketplace() {
  const { data: projects = [], isLoading } = useProjectsQuery();
  const [tab, setTab] = useState<ProjectStatus | "all">("all");
  const [niche, setNiche] = useState("All");
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    let list = projects.filter((p) => {
      const tabMatch = tab === "all" || p.status === tab;
      const nicheMatch = niche === "All" || p.niche === niche;
      return tabMatch && nicheMatch;
    });

    if (sort === "budget_high") {
      list = [...list].sort((a, b) => b.budget - a.budget);
    } else if (sort === "deadline") {
      list = [...list].sort(
        (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
    }

    return list;
  }, [projects, tab, niche, sort]);

  const availableCount = projects.filter((p) => p.status === "available").length;

  return (
    <div>
      <PageHeader
        title="Project marketplace"
        description="Browse creator briefs, accept projects that match your niche, and grow your earnings."
      />

      {availableCount > 0 && (
        <div className={styles.banner}>
          <Sparkles size={16} />
          <span>
            <strong>{availableCount}</strong> open brief
            {availableCount !== 1 ? "s" : ""} ready to accept
          </span>
        </div>
      )}

      <div className={styles.filtersRow}>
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
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterControls}>
          <div className={styles.nicheFilter}>
            <Filter size={16} />
            <select
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              className={styles.nicheSelect}
            >
              {NICHES.map((n) => (
                <option key={n} value={n} className={styles.option}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.sortFilter}>
            <ArrowUpDown size={16} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className={styles.nicheSelect}
            >
              <option value="newest" className={styles.option}>
                Newest
              </option>
              <option value="budget_high" className={styles.option}>
                Highest budget
              </option>
              <option value="deadline" className={styles.option}>
                Soonest deadline
              </option>
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 size={18} className={styles.spinner} />
          Loading marketplace…
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No projects found"
          description="Try a different filter or check back later for new briefs."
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
              <Card hover glass className={styles.card}>
                <div className={styles.cardHeader}>
                  <StatusBadge label={project.niche} variant="purple" />
                  <StatusBadge
                    label={project.status}
                    variant={
                      project.status === "available"
                        ? "success"
                        : project.status === "active"
                          ? "purple"
                          : "default"
                    }
                  />
                </div>

                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>

                <div className={styles.metaRow}>
                  <span className={styles.metaItem}>
                    <Calendar size={13} />
                    {project.deadline}
                  </span>
                  <span className={styles.metaItem}>
                    <Clock size={13} />
                    {project.editingStyle}
                  </span>
                  <span>{project.platform}</span>
                </div>

                <ProjectBudgetDisplay project={project} variant="compact" />

                <div className={styles.cardFooter}>
                  <p className={styles.creatorName}>by {project.creatorName}</p>
                  <div className={styles.actionButtons}>
                    <Link href={`/editor/projects/${project.id}`}>
                      <Button
                        size="sm"
                        className={styles.acceptBtn}
                      >
                        {project.status === "available"
                          ? "Propose rate"
                          : "View brief"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
