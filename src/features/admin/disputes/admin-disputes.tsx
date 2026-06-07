"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { getDisputes, updateDispute } from "@/lib/storage/admin";
import { useState } from "react";
import styles from "./admin-disputes.module.scss";

export function AdminDisputes() {
  const [disputes, setDisputes] = useState(() => getDisputes());

  const resolve = (id: string) => {
    updateDispute(id, "resolved");
    setDisputes(getDisputes());
  };

  return (
    <div className={styles.list}>
      {disputes.map((d) => (
        <Card key={d.id} glass>
          <div className={styles.row}>
            <div>
              <p className={styles.title}>{d.projectTitle}</p>
              <p className={styles.subtitle}>
                {d.creatorName} vs {d.editorName}
              </p>
              <p className={styles.reason}>{d.reason}</p>
              <p className={styles.meta}>
                {d.createdAt} · ₹{d.amount}
              </p>
            </div>
            <div className={styles.actions}>
              <StatusBadge
                label={d.status}
                variant={
                  d.status === "resolved"
                    ? "success"
                    : d.status === "escalated"
                      ? "warning"
                      : "default"
                }
              />
              {d.status !== "resolved" && (
                <Button size="sm" onClick={() => resolve(d.id)}>
                  Mark resolved
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
