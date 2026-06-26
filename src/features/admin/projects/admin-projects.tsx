"use client";

import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { useAdminProjectsQuery } from "@/features/admin/hooks/use-admin";
import { Loader2 } from "lucide-react";
import styles from "./admin-projects.module.scss";

export function AdminProjects() {
  const { data: projects = [], isLoading, isError } = useAdminProjectsQuery();

  return (
    <div>
      <p className={styles.description}>
        All projects on the platform — monitor status and assignments.
      </p>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={24} />
          <p>Loading projects…</p>
        </div>
      ) : isError ? (
        <Card glass className={styles.emptyCard}>
          <p>Could not load projects from the API.</p>
        </Card>
      ) : projects.length === 0 ? (
        <Card glass className={styles.emptyCard}>
          <p className={styles.emptyTitle}>No projects yet</p>
          <p className={styles.emptyText}>Projects will appear here as creators post briefs.</p>
        </Card>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.theadRow}>
                <th className={styles.th}>Project</th>
                <th className={styles.th}>Creator</th>
                <th className={styles.th}>Editor</th>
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
                  <td className={styles.tdMuted}>{p.editorName ?? "—"}</td>
                  <td className={styles.tdBudget}>₹{p.budget.toLocaleString("en-IN")}</td>
                  <td className={styles.td}>
                    <StatusBadge label={p.status} variant="purple" />
                  </td>
                  <td className={styles.tdMuted}>
                    {new Date(p.deadline).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
