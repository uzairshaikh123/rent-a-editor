import { AuthForm } from "@/features/auth/auth-form";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = {
  title: "Sign up | RentaEditor",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<div className={styles.fallback} />}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
