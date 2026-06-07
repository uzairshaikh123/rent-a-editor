"use client";

import { cn } from "@/lib/utils/cn";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CreatorDataInit } from "./creator-data-init";
import { CreatorGuard } from "./creator-guard";
import { CreatorMobileDrawer } from "./creator-mobile-drawer";
import { CreatorSidebar } from "./creator-sidebar";
import { CreatorTopbar } from "./creator-topbar";
import styles from "./creator-shell.module.scss";

export function CreatorShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isChat = pathname.includes("/chat");

  return (
    <CreatorGuard>
      <CreatorDataInit />
      <div className={styles.root}>
        <div className={styles.gradientOverlay} />
        <div
          className={styles.gridOverlay}
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
        <CreatorSidebar />
        <CreatorMobileDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
        <main className={cn(styles.main, isChat && styles.mainFill)}>
          <CreatorTopbar onMenuOpen={() => setMobileMenuOpen(true)} />
          <div className={cn(styles.content, isChat && styles.contentFill)}>
            {children}
          </div>
        </main>
      </div>
    </CreatorGuard>
  );
}
