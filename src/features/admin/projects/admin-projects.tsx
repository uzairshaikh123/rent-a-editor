"use client";

import { StatusBadge } from "@/components/ui/badge";
import { getAdminProjects } from "@/lib/storage/admin";
import styles from "./admin-projects.module.scss";

export function AdminProjects() {
  const projects = getAdminProjects();

  return (
    <div>
      <p className={styles.description}>
        All projects on the platform — monitor status and assignments.
      </p>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.theadRow}>
              <th className={styles.th}>Project</th>
              <th className={styles.th}>Creator</th>
              <th className={styles.th}>Budget</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th}>Deadline</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className={styles.tbodyRow}>
                <td className={styles.tdMedium}>{p.title}</td>
                <td className={styles.tdMuted}>{p.creatorName}</td>
                <td className={styles.tdBudget}>₹{p.budget}</td>
                <td className={styles.td}>
                  <StatusBadge label={p.status} variant="purple" />
                </td>
                <td className={styles.tdMuted}>{p.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
