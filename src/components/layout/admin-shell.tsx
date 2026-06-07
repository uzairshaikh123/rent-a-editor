"use client";

import { useState } from "react";
import { AdminDataInit } from "./admin-data-init";
import { AdminGuard } from "./admin-guard";
import { AdminMobileDrawer } from "./admin-mobile-drawer";
import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";
import styles from "./admin-shell.module.scss";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AdminGuard>
      <AdminDataInit />
      <div className={styles.root}>
        <div className={styles.gradientOverlay} />
        <AdminSidebar />
        <AdminMobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
        <main className={styles.main}>
          <div className={styles.topbarWrapper}>
            <AdminTopbar onMenuOpen={() => setMobileOpen(true)} />
          </div>
          <div className={styles.content}>{children}</div>
        </main>
      </div>
    </AdminGuard>
  );
}
