import Link from "next/link";
import styles from "./navbar.module.scss";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/editors", label: "Editors" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/signup", label: "Become Editor" },
] as const;

function SparkleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l1.2 4.2L17.5 8l-4.3 1.8L12 14l-1.2-4.2L6.5 8l4.3-1.8L12 2zm0 10l2.5 5 5 2.5-5 2.5L12 22l-2.5-5-5-2.5 5-2.5L12 12z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.nav}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <SparkleIcon />
          </span>
          Renta<span className={styles.logoAccent}>Editor</span>
        </Link>

        <ul className={styles.navLinks}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={styles.navLink}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.navActions}>
          <button type="button" className={styles.iconBtn} aria-label="Toggle theme">
            <SunIcon />
          </button>
          <Link href="/login" className={styles.btnOutline}>
            Login
          </Link>
          <Link href="/signup" className={styles.btnPrimary}>
            Get Started
          </Link>
        </div>
      </header>
    </div>
  );
}
