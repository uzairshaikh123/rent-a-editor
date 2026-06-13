import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/marketing-navbar";
import styles from "./legal-page-shell.module.scss";

interface LegalPageShellProps {
  title: string;
  description: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  title,
  description,
  lastUpdated = "13 June 2026",
  children,
}: LegalPageShellProps) {
  return (
    <div className={styles.page}>
      <MarketingNavbar />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>RentaEditor</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.description}>{description}</p>
          <p className={styles.updated}>Last updated: {lastUpdated}</p>
        </header>
        <article className={styles.prose}>{children}</article>
      </main>
      <MarketingFooter />
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
