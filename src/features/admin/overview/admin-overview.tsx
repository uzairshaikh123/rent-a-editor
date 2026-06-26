"use client";

import { Card } from "@/components/ui/card";
import { useAdminStatsQuery } from "@/features/admin/hooks/use-admin";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  FolderKanban,
  IndianRupee,
  Loader2,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import styles from "./admin-overview.module.scss";

function KpiCard({
  title,
  value,
  sub,
  icon: Icon,
  href,
  index,
}: {
  title: string;
  value: string;
  sub?: string;
  icon: typeof Users;
  href?: string;
  index: number;
}) {
  const content = (
    <Card hover={!!href} className={styles.kpiCard}>
      <Icon className={styles.kpiIcon} size={20} />
      <p className={styles.kpiTitle}>{title}</p>
      <p className={styles.kpiValue}>{value}</p>
      {sub && <p className={styles.kpiSub}>{sub}</p>}
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      {href ? <Link href={href}>{content}</Link> : content}
    </motion.div>
  );
}

export function AdminOverview() {
  const { data: stats, isLoading, isError } = useAdminStatsQuery();

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 className={styles.spinner} size={28} />
        <p>Loading dashboard…</p>
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <Card glass className={styles.errorCard}>
        <p className={styles.errorTitle}>Could not load dashboard</p>
        <p className={styles.errorText}>
          Make sure the backend is running and you are signed in as an admin.
        </p>
      </Card>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.kpiGrid}>
        <KpiCard
          index={0}
          title="Total Users"
          value={String(stats.totalUsers)}
          sub={`${stats.creators} creators · ${stats.editors} editors`}
          icon={Users}
          href="/admin/creators"
        />
        <KpiCard
          index={1}
          title="Verified Editors"
          value={String(stats.verifiedEditors)}
          sub={`Across ${stats.editors} editors`}
          icon={ShieldCheck}
          href="/admin/editors"
        />
        <KpiCard
          index={2}
          title="Projects"
          value={String(stats.projects)}
          sub={`${stats.activeProjects} active · ${stats.completedProjects} completed`}
          icon={FolderKanban}
          href="/admin/projects"
        />
        <KpiCard
          index={3}
          title="Revenue (15%)"
          value={`₹${stats.revenue.toLocaleString("en-IN")}`}
          sub="From completed jobs"
          icon={IndianRupee}
        />
        <KpiCard
          index={4}
          title="Pending Reviews"
          value={String(stats.pendingReviews)}
          sub="Verification queue"
          icon={ShieldCheck}
          href="/admin/verifications"
        />
        <KpiCard
          index={5}
          title="Open Disputes"
          value={String(stats.openDisputes)}
          sub="Awaiting resolution"
          icon={AlertTriangle}
          href="/admin/disputes"
        />
        <KpiCard
          index={6}
          title="Creators"
          value={String(stats.creators)}
          icon={Users}
          href="/admin/creators"
        />
        <KpiCard
          index={7}
          title="Editors"
          value={String(stats.editors)}
          icon={Users}
          href="/admin/editors"
        />
      </div>

      {stats.pendingReviews > 0 && (
        <Card glass className={styles.alertCard}>
          <div className={styles.alertContent}>
            <ShieldCheck className={styles.alertIcon} size={22} />
            <div>
              <p className={styles.alertTitle}>
                {stats.pendingReviews} editor
                {stats.pendingReviews === 1 ? "" : "s"} awaiting verification
              </p>
              <p className={styles.alertText}>
                Review portfolios and skill tests to unlock their workspace.
              </p>
            </div>
          </div>
          <Link href="/admin/verifications" className={styles.alertLink}>
            Review queue →
          </Link>
        </Card>
      )}
    </div>
  );
}
