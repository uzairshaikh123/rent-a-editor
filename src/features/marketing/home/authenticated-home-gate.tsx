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
    if (loading || !user) return;
    router.replace(getRoleDashboard(user.role));
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return <>{children}</>;
}
