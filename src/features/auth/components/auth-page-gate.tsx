"use client";

import { getRoleDashboard } from "@/features/auth/utils/get-role-dashboard";
import { useAuth } from "@/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "@/features/marketing/home/authenticated-home-gate.module.scss";

/** Redirect signed-in users away from login/signup to their dashboard. */
export function AuthPageGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    router.replace(getRoleDashboard(user.role));
  }, [user, router]);

  if (loading || user) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return <>{children}</>;
}
