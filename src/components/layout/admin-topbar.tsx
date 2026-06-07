"use client";

import { UserProfileMenu } from "@/components/layout/user-profile-menu";
import { getAdminStats } from "@/lib/storage/admin";
import { ArrowRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./admin-topbar.module.scss";

const TITLES: Record<string, string> = {
  "/admin/overview": "Operations",
  "/admin/verifications": "Verifications",
  "/admin/projects": "Projects",
  "/admin/disputes": "Disputes",
  "/admin/users": "Users",
  "/admin/featured": "Featured",
  "/admin/moderation": "Moderation",
  "/admin/profile": "Profile",
};

export function AdminTopbar({ onMenuOpen }: { onMenuOpen: () => void }) {
  const pathname = usePathname();
  const title =
    Object.entries(TITLES).find(([p]) => pathname.startsWith(p))?.[1] ??
    "Admin";
  const stats = getAdminStats();
  const isOverview = pathname.startsWith("/admin/overview");

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.leftSection}>
          <button
            type="button"
            onClick={onMenuOpen}
            className={styles.menuButton}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className={styles.titleSection}>
            {isOverview && (
              <p className={styles.statusLine}>
                <span className={styles.statusDot} />
                System status: All systems normal
              </p>
            )}
            <h1 className={styles.title}>{title}</h1>
            {isOverview && (
              <p className={styles.subtitle}>
                Internal cockpit for moderation, verification & growth.
              </p>
            )}
          </div>
        </div>
        <div className={styles.rightSection}>
          {stats.pendingReviews > 0 && (
            <Link href="/admin/verifications" className={styles.pendingLink}>
              {stats.pendingReviews} pending <ArrowRight size={16} className={styles.pendingArrow} />
            </Link>
          )}
          <UserProfileMenu />
        </div>
      </div>
    </header>
  );
}
