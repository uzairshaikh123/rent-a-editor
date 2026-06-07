"use client";

import { NotificationMenu } from "@/features/notifications/components/notification-menu";
import { UserProfileMenu } from "@/components/layout/user-profile-menu";
import { Menu, Plus, Search } from "lucide-react";
import Link from "next/link";
import styles from "./dashboard-topbar.module.scss";

interface DashboardTopbarProps {
  eyebrow: string;
  title: string;
  onMenuOpen: () => void;
  primaryAction?: { href: string; label: string };
}

export function DashboardTopbar({
  eyebrow,
  title,
  onMenuOpen,
  primaryAction,
}: DashboardTopbarProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <button
            type="button"
            onClick={onMenuOpen}
            className={styles.menuButton}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <div className={styles.titleBlock}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1 className={styles.title}>{title}</h1>
          </div>
        </div>

        <div className={styles.actions}>
          {primaryAction && (
            <Link href={primaryAction.href} className={styles.primaryAction}>
              <Plus size={16} strokeWidth={2.5} />
              <span>{primaryAction.label}</span>
            </Link>
          )}
          <div className={styles.searchWrap}>
            <Search className={styles.searchIcon} size={16} />
            <input
              type="search"
              placeholder="Search..."
              className={styles.searchInput}
              aria-label="Search"
            />
          </div>
          <NotificationMenu />
          <UserProfileMenu />
        </div>
      </div>
    </header>
  );
}
