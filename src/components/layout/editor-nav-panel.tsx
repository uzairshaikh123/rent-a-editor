"use client";

import { cn } from "@/lib/utils/cn";
import { useEditorOnboardingQuery } from "@/features/editor/hooks/use-editor-onboarding";
import { useAuth } from "@/providers/auth-provider";
import { Sparkles } from "lucide-react";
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
  const { data: onboarding } = useEditorOnboardingQuery(user?.role === "editor");

  const verification = onboarding?.verification;
  const needsVerification =
    verification?.status !== "approved" &&
    verification?.status !== "pending_review";

  return (
    <div className={styles.root}>
      {showBrand && (
        <div className={styles.brandSection}>
          <div className={styles.logoIcon}>
            <Sparkles size={16} />
          </div>
          <div>
            <p className={styles.brandTitle}>RentaEditor</p>
            <p className={styles.brandSubtitle}>Editor Studio</p>
          </div>
        </div>
      )}

      <nav className={styles.nav}>
        {EDITOR_NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          const highlight = href === "/verification" && needsVerification;

          return (
            <Link key={href} href={href} onClick={onNavigate}>
              <span
                className={cn(
                  styles.navLink,
                  active ? styles.navLinkActive : styles.navLinkInactive,
                  highlight && !active && styles.navLinkHighlight
                )}
              >
                <Icon size={18} />
                {label}
                {highlight && (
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
