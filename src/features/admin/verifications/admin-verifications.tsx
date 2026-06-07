"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { getVerifications, updateVerification } from "@/lib/storage/admin";
import { cn } from "@/lib/utils/cn";
import { Check, X } from "lucide-react";
import { useState } from "react";
import styles from "./admin-verifications.module.scss";

export function AdminVerifications() {
  const [list, setList] = useState(() => getVerifications());
  const [filter, setFilter] = useState<"all" | "pending_review">("pending_review");

  const filtered = list.filter((v) =>
    filter === "all" ? true : v.status === "pending_review"
  );

  const approve = (id: string) => {
    updateVerification(id, "approved");
    setList(getVerifications());
  };

  const reject = (id: string) => {
    updateVerification(id, "rejected");
    setList(getVerifications());
  };

  return (
    <div>
      <div className={styles.filterRow}>
        {(["pending_review", "all"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              styles.filterBtn,
              filter === f ? styles.filterBtnActive : styles.filterBtnInactive
            )}
          >
            {f === "pending_review" ? "Pending" : "All"}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {filtered.map((v) => (
          <Card key={v.id} glass className={styles.card}>
            <div>
              <p className={styles.editorName}>{v.editorName}</p>
              <p className={styles.editorMeta}>
                {v.email} · {v.niche}
              </p>
              <p className={styles.submittedAt}>
                Submitted {new Date(v.submittedAt).toLocaleDateString()}
              </p>
            </div>
            <div className={styles.actions}>
              <StatusBadge
                label={v.status.replace("_", " ")}
                variant={
                  v.status === "approved"
                    ? "success"
                    : v.status === "rejected"
                      ? "default"
                      : "warning"
                }
              />
              {v.status === "pending_review" && (
                <>
                  <Button size="sm" variant="outline" onClick={() => reject(v.id)}>
                    <X size={16} />
                  </Button>
                  <Button size="sm" onClick={() => approve(v.id)}>
                    <Check size={16} /> Approve
                  </Button>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
