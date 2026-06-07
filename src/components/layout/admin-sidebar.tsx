"use client";

import { AdminNavPanel } from "./admin-nav-panel";
import styles from "./admin-sidebar.module.scss";

export function AdminSidebar() {
  return (
    <aside className={styles.aside}>
      <AdminNavPanel />
    </aside>
  );
}
