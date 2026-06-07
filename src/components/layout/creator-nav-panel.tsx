"use client";

import { cn } from "@/lib/utils/cn";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CREATOR_NAV } from "./creator-nav-config";
import styles from "./creator-nav-panel.module.scss";

interface CreatorNavPanelProps {
  onNavigate?: () => void;
  showBrand?: boolean;
}

export function CreatorNavPanel({
  onNavigate,
  showBrand = true,
}: CreatorNavPanelProps) {
  const pathname = usePathname();

  return (
    <div className={styles.root}>
      {showBrand && (
        <div className={styles.brandSection}>
          <div className={styles.logoIcon}>
            <Sparkles size={16} />
          </div>
          <div>
            <p className={styles.brandTitle}>RentaEditor</p>
            <p className={styles.brandSubtitle}>Creator Studio</p>
          </div>
        </div>
      )}

      <nav className={styles.nav}>
        {CREATOR_NAV.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link key={href} href={href} onClick={onNavigate}>
              <span
                className={cn(
                  styles.navLink,
                  active ? styles.navLinkActive : styles.navLinkInactive,
                  href === "/creator/post" && !active && styles.navLinkPost
                )}
              >
                <Icon size={18} />
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
