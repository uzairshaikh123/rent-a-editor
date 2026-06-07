"use client";

import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAdminUsers, updateAdminUser } from "@/lib/storage/admin";
import { cn } from "@/lib/utils/cn";
import { useState } from "react";
import styles from "./admin-users.module.scss";

export function AdminUsers() {
  const [users, setUsers] = useState(() => getAdminUsers());
  const [roleFilter, setRoleFilter] = useState<"all" | "creator" | "editor">("all");

  const filtered = users.filter(
    (u) => roleFilter === "all" || u.role === roleFilter
  );

  const toggleSuspend = (id: string, current: string) => {
    updateAdminUser(id, {
      status: current === "active" ? "suspended" : "active",
    });
    setUsers(getAdminUsers());
  };

  return (
    <div>
      <div className={styles.filterRow}>
        {(["all", "creator", "editor"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRoleFilter(r)}
            className={cn(
              styles.filterBtn,
              roleFilter === r ? styles.filterBtnActive : styles.filterBtnInactive
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((u) => (
          <Card key={u.id} glass>
            <div className={styles.userRow}>
              <div className={styles.avatar}>
                {u.avatar}
              </div>
              <div className={styles.userInfo}>
                <p className={styles.userName}>{u.name}</p>
                <p className={styles.userEmail}>{u.email}</p>
                <div className={styles.badges}>
                  <StatusBadge label={u.role} variant="purple" />
                  <StatusBadge
                    label={u.status}
                    variant={u.status === "active" ? "success" : "warning"}
                  />
                  {u.verified && (
                    <StatusBadge label="verified" variant="success" />
                  )}
                </div>
              </div>
            </div>
            {u.projectsCount !== undefined && (
              <p className={styles.stats}>
                {u.projectsCount} projects · Joined {u.joinedAt}
              </p>
            )}
            <Button
              variant="outline"
              size="sm"
              className={styles.suspendBtn}
              onClick={() => toggleSuspend(u.id, u.status)}
            >
              {u.status === "active" ? "Suspend" : "Reactivate"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
