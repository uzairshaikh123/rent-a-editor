"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { useAdminStatsQuery } from "@/features/admin/hooks/use-admin";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "./admin-nav-config";
import styles from "./admin-nav-panel.module.scss";

interface AdminNavPanelProps {
  onNavigate?: () => void;
  showBrand?: boolean;
}

export function AdminNavPanel({ onNavigate, showBrand = true }: AdminNavPanelProps) {
  const pathname = usePathname();
  const { data: stats } = useAdminStatsQuery();
  const pending = stats?.pendingReviews ?? 0;

  return (
    <div className={styles.root}>
      {showBrand && (
        <div className={styles.brandSection}>
          <div className={styles.brandInner}>
            <BrandLogo variant="sidebar" href="/admin/overview" />
            <div className={styles.brandMeta}>
              <span className={styles.adminBadge}>Admin</span>
              <p className={styles.brandSubtitle}>Admin workspace</p>
            </div>
          </div>
        </div>
      )}

      <nav className={styles.nav}>
        {ADMIN_NAV.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href || pathname.startsWith(`${href}/`);
          const showBadge =
            href === "/admin/verifications" && pending > 0;

          return (
            <Link key={href} href={href} onClick={onNavigate}>
              <span
                className={cn(
                  styles.navLink,
                  active ? styles.navLinkActive : styles.navLinkInactive
                )}
              >
                <Icon size={18} />
                {label}
                {showBadge && (
                  <span className={styles.badge}>{pending}</span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
