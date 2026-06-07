"use client";

import { CreatorNavPanel } from "./creator-nav-panel";
import styles from "./creator-sidebar.module.scss";

export function CreatorSidebar() {
  return (
    <aside className={styles.aside}>
      <CreatorNavPanel />
    </aside>
  );
}
