"use client";

import { EditorNavPanel } from "./editor-nav-panel";
import styles from "./editor-sidebar.module.scss";

export function EditorSidebar() {
  return (
    <aside className={styles.aside}>
      <EditorNavPanel />
    </aside>
  );
}
