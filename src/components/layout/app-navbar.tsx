"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";
import { UserProfileMenu } from "@/components/layout/user-profile-menu";
import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";
import { Menu, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./app-navbar.module.scss";

export type AppNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

interface AppNavbarProps {
  nav: readonly AppNavItem[];
  brandHref: string;
  brandSubtitle: string;
  primaryAction?: { href: string; label: string };
  onMenuOpen: () => void;
}

export function AppNavbar({
  nav,
  brandHref,
  brandSubtitle,
  primaryAction,
  onMenuOpen,
}: AppNavbarProps) {
  const pathname = usePathname();

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button
          type="button"
          onClick={onMenuOpen}
          className={styles.menuButton}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <div className={styles.brand}>
          <BrandLogo variant="navbar" href={brandHref} />
          <span className={styles.brandSubtitle}>{brandSubtitle}</span>
        </div>

        <nav className={styles.nav} aria-label="Main">
          {nav.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href || pathname.startsWith(`${href}/`);

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  styles.navLink,
                  active && styles.navLinkActive,
                  href.includes("/post") && !active && styles.navLinkPost
                )}
              >
                <Icon size={16} strokeWidth={1.75} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          {primaryAction && (
            <>
              <Link href={primaryAction.href} className={styles.primaryAction}>
                <Plus size={15} strokeWidth={2.5} />
                {primaryAction.label}
              </Link>
              <Link
                href={primaryAction.href}
                className={styles.primaryActionMobile}
                aria-label={primaryAction.label}
              >
                <Plus size={18} strokeWidth={2.5} />
              </Link>
            </>
          )}
          <NotificationMenu />
          <UserProfileMenu />
        </div>
      </div>
    </header>
  );
}
