"use client";

import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./editor-guard.module.scss";

export function EditorGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login?redirect=/editor/dashboard");
      return;
    }
    if (user.role === "admin") {
      router.replace("/admin/overview");
      return;
    }
    if (user.role !== "editor") {
      router.replace("/login?redirect=/editor/dashboard");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "editor") {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return <>{children}</>;
}
