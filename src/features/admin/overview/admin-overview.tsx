"use client";

import { Card } from "@/components/ui/card";
import { getAdminStats } from "@/lib/storage/admin";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  FolderKanban,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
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
    <Card
      hover={!!href}
      className={styles.kpiCard}
    >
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
  const s = getAdminStats();

  return (
    <div className={styles.page}>
      <div className={styles.kpiGrid}>
        <KpiCard
          index={0}
          title="Total Users"
          value={String(s.totalUsers)}
          sub={`${s.creators} creators · ${s.editors} editors`}
          icon={Users}
          href="/admin/users"
        />
        <KpiCard
          index={1}
          title="Verified Editors"
          value={String(s.verifiedEditors)}
          sub={`Across ${s.editors} editors`}
          icon={ShieldCheck}
          href="/admin/verifications"
        />
        <KpiCard
          index={2}
          title="Projects"
          value={String(s.projects)}
          sub="Live on platform"
          icon={FolderKanban}
          href="/admin/projects"
        />
        <KpiCard
          index={3}
          title="Revenue (15%)"
          value={`₹${s.revenue.toLocaleString("en-IN")}`}
          sub="From completed jobs"
          icon={IndianRupee}
        />
        <KpiCard
          index={4}
          title="Pending Reviews"
          value={String(s.pendingReviews)}
          sub="Verification queue"
          icon={ShieldCheck}
          href="/admin/verifications"
        />
        <KpiCard
          index={5}
          title="Open Disputes"
          value={String(s.openDisputes)}
          sub="Awaiting resolution"
          icon={AlertTriangle}
          href="/admin/disputes"
        />
        <KpiCard
          index={6}
          title="Creators"
          value={String(s.creators)}
          icon={Users}
          href="/admin/users"
        />
        <KpiCard
          index={7}
          title="Editors"
          value={String(s.editors)}
          icon={Users}
          href="/admin/users"
        />
      </div>

      <div className={styles.chartsGrid}>
        <Card glass>
          <div className={styles.chartHeader}>
            <div>
              <p className={styles.chartTitle}>User growth</p>
              <p className={styles.chartSubtitle}>Last 12 weeks</p>
            </div>
            <span className={styles.growthBadge}>
              <TrendingUp size={14} /> +{s.userGrowth}%
            </span>
          </div>
          <div className={styles.chartBars}>
            {[40, 55, 45, 60, 50, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
              <div
                key={i}
                className={styles.chartBarViolet}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </Card>
        <Card glass>
          <div className={styles.chartHeader}>
            <div>
              <p className={styles.chartTitle}>Projects created</p>
              <p className={styles.chartSubtitle}>Last 12 weeks</p>
            </div>
            <span className={styles.growthBadge}>
              <TrendingUp size={14} /> +{s.projectGrowth}%
            </span>
          </div>
          <div className={styles.chartBars}>
            {[30, 45, 50, 48, 62, 58, 72, 68, 78, 82, 88, 95].map((h, i) => (
              <div
                key={i}
                className={styles.chartBarIndigo}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
