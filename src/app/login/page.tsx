import { AuthForm } from "@/features/auth/auth-form";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = {
  title: "Login | RentaEditor",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className={styles.fallback} />}>
      <AuthForm mode="login" />
    </Suspense>
  );
}
