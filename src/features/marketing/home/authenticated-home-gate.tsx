"use client";

import { getRoleDashboard } from "@/features/auth/utils/get-role-dashboard";
import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./authenticated-home-gate.module.scss";

export function AuthenticatedHomeGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    router.replace(getRoleDashboard(user.role));
  }, [user, router]);

  useEffect(() => {
    if (!loading && !user) {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [loading, user]);

  if (user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return <>{children}</>;
}
