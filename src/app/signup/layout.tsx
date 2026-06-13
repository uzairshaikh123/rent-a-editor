import { AuthPageGate } from "@/features/auth/components/auth-page-gate";
import styles from "./layout.module.scss";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthPageGate>
      <div className={styles.root}>{children}</div>
    </AuthPageGate>
  );
}
