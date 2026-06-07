"use client";

import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./creator-guard.module.scss";

export function CreatorGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login?redirect=/creator/dashboard");
      return;
    }
    if (user.role === "admin") {
      router.replace("/admin/overview");
      return;
    }
    if (user.role !== "creator") {
      router.replace("/login?redirect=/creator/dashboard");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "creator") {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return <>{children}</>;
}
