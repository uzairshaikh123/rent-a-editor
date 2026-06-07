import styles from "./layout.module.scss";

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.root}>{children}</div>
  );
}
