"use client";

import { Card } from "@/components/ui/card";
import { useAdminModerationQuery } from "@/features/admin/hooks/use-admin";
import { Loader2 } from "lucide-react";
import styles from "./admin-moderation.module.scss";

export function AdminModeration() {
  const { data: items = [], isLoading, isError } = useAdminModerationQuery();

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 className={styles.spinner} size={24} />
        <p>Loading moderation queue…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <Card glass className={styles.emptyCard}>
        <p>Could not load moderation queue.</p>
      </Card>
    );
  }

  if (items.length === 0) {
    return (
      <Card glass className={styles.emptyCard}>
        <p className={styles.emptyTitle}>Moderation queue is empty</p>
        <p className={styles.emptyText}>
          Reported profiles, messages, and portfolio items will appear here.
        </p>
      </Card>
    );
  }

  return (
    <div className={styles.list}>
      {items.map((m) => (
        <Card key={m.id} glass>
          <p>{m.reportedUser}</p>
        </Card>
      ))}
    </div>
  );
}
