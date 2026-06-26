"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { useEditorOnboardingQuery } from "@/features/editor/hooks/use-editor-onboarding";
import { isEditorVerified } from "@/features/editor/hooks/use-editor-verification-status";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { Lock } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EDITOR_NAV } from "./editor-nav-config";
import styles from "./editor-nav-panel.module.scss";

interface EditorNavPanelProps {
  onNavigate?: () => void;
  showBrand?: boolean;
}

export function EditorNavPanel({ onNavigate, showBrand = true }: EditorNavPanelProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { data: onboarding } = useEditorOnboardingQuery();

  const verification = onboarding?.verification;
  const verified = isEditorVerified(verification?.status);
  const needsVerification =
    verification?.status !== "approved" &&
    verification?.status !== "pending_review";

  return (
    <div className={styles.root}>
      {showBrand && (
        <div className={styles.brandSection}>
          <BrandLogo variant="sidebar" subtitle="Editor Studio" />
        </div>
      )}

      <nav className={styles.nav}>
        {EDITOR_NAV.map(({ href, label, icon: Icon, lockedUntilVerified }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          const highlight = href === "/verification" && needsVerification;
          const locked = lockedUntilVerified && !verified;

          return (
            <Link key={href} href={href} onClick={onNavigate}>
              <span
                className={cn(
                  styles.navLink,
                  active ? styles.navLinkActive : styles.navLinkInactive,
                  highlight && !active && styles.navLinkHighlight,
                  locked && !active && styles.navLinkLocked
                )}
              >
                <Icon size={18} />
                {label}
                {locked && (
                  <Lock size={14} className={styles.lockIcon} aria-label="Locked until verified" />
                )}
                {highlight && !locked && (
                  <span className={styles.highlightDot} />
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
