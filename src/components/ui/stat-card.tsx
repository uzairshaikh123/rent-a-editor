"use client";

import { Card } from "./card";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import styles from "./stat-card.module.scss";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  className?: string;
}

export function StatCard({ label, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className={cn(styles.card, className)} hover>
        <div className={styles.glow} />
        <div className={styles.inner}>
          <div>
            <p className={styles.label}>{label}</p>
            <p className={styles.value}>{value}</p>
            {trend && <p className={styles.trend}>{trend}</p>}
          </div>
          <div className={styles.iconWrap}>
            <Icon size={20} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
