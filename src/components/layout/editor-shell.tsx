"use client";

import { cn } from "@/lib/utils/cn";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { EditorDataInit } from "./editor-data-init";
import { EditorGuard } from "./editor-guard";
import { EditorMobileDrawer } from "./editor-mobile-drawer";
import { EditorSidebar } from "./editor-sidebar";
import { EditorTopbar } from "./editor-topbar";
import styles from "./editor-shell.module.scss";

export function EditorShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isChat = pathname.includes("/chat");

  return (
    <EditorGuard>
      <EditorDataInit />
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

        <EditorSidebar />
        <EditorMobileDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        <main className={cn(styles.main, isChat && styles.mainFill)}>
          <EditorTopbar onMenuOpen={() => setMobileMenuOpen(true)} />
          <div className={cn(styles.content, isChat && styles.contentFill)}>
            {children}
          </div>
        </main>
      </div>
    </EditorGuard>
  );
}
