"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { getModerationQueue, updateModeration } from "@/lib/storage/admin";
import { useState } from "react";
import styles from "./admin-moderation.module.scss";

export function AdminModeration() {
  const [items, setItems] = useState(() => getModerationQueue());

  const action = (id: string, status: "approved" | "removed") => {
    updateModeration(id, status);
    setItems(getModerationQueue());
  };

  return (
    <div className={styles.list}>
      {items.map((m) => (
        <Card key={m.id} glass>
          <div className={styles.row}>
            <div>
              <div className={styles.badges}>
                <StatusBadge label={m.type} variant="purple" />
                <StatusBadge
                  label={m.status}
                  variant={m.status === "pending" ? "warning" : "success"}
                />
              </div>
              <p className={styles.reportedUser}>Reported: {m.reportedUser}</p>
              <p className={styles.reason}>{m.reason}</p>
              <p className={styles.date}>{m.createdAt}</p>
            </div>
            {m.status === "pending" && (
              <div className={styles.actionButtons}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => action(m.id, "approved")}
                >
                  Dismiss
                </Button>
                <Button size="sm" onClick={() => action(m.id, "removed")}>
                  Remove content
                </Button>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
