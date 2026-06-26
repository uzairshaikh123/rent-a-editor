"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import {
  useAdminDisputesQuery,
  useUpdateAdminDisputeMutation,
} from "@/features/admin/hooks/use-admin";
import { cn } from "@/lib/utils/cn";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import styles from "./admin-disputes.module.scss";

export function AdminDisputes() {
  const [filter, setFilter] = useState<"all" | "open" | "escalated" | "resolved">("open");
  const { data: disputes = [], isLoading, isError } = useAdminDisputesQuery(filter);
  const updateDispute = useUpdateAdminDisputeMutation();

  return (
    <div className={styles.page}>
      <div className={styles.filterRow}>
        {(["open", "escalated", "resolved", "all"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              styles.filterBtn,
              filter === f ? styles.filterBtnActive : styles.filterBtnInactive
            )}
          >
            {f === "all" ? "All" : f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} size={24} />
          <p>Loading disputes…</p>
        </div>
      ) : isError ? (
        <Card glass className={styles.emptyCard}>
          <p>Could not load disputes from the API.</p>
        </Card>
      ) : disputes.length === 0 ? (
        <Card glass className={styles.emptyCard}>
          <p className={styles.emptyTitle}>No disputes</p>
          <p className={styles.emptyText}>
            {filter === "open"
              ? "No open disputes — the queue is clear."
              : "No disputes match this filter."}
          </p>
        </Card>
      ) : (
        <div className={styles.list}>
          {disputes.map((d) => (
            <Card key={d.id} glass className={styles.card}>
              <div className={styles.row}>
                <div>
                  <p className={styles.title}>{d.projectTitle}</p>
                  <p className={styles.subtitle}>
                    {d.creatorName} vs {d.editorName ?? "—"}
                  </p>
                  <p className={styles.reason}>{d.reason}</p>
                  {d.details && <p className={styles.details}>{d.details}</p>}
                  <p className={styles.meta}>
                    Filed by {d.raisedByName} ·{" "}
                    {new Date(d.createdAt).toLocaleString()} · ₹
                    {d.amount.toLocaleString("en-IN")}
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
                    <div className={styles.actionBtns}>
                      {d.status === "open" && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updateDispute.isPending}
                          onClick={() =>
                            updateDispute.mutate({ id: d.id, status: "escalated" })
                          }
                        >
                          Escalate
                        </Button>
                      )}
                      <Button
                        size="sm"
                        disabled={updateDispute.isPending}
                        onClick={() =>
                          updateDispute.mutate({ id: d.id, status: "resolved" })
                        }
                      >
                        Resolve
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
