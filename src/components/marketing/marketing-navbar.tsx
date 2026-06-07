"use client";

import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import styles from "./marketing-navbar.module.scss";

const NAV_LINKS = [
  { href: "/", label: "Home", sectionId: null },
  { href: "/editors", label: "Editors", sectionId: null },
  { href: "#how-it-works", label: "How it works", sectionId: "how-it-works" },
  { href: "#features", label: "Features", sectionId: "features" },
  { href: "#faq", label: "FAQ", sectionId: "faq" },
  { href: "/signup", label: "Become Editor", sectionId: null },
] as const;

export function MarketingNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const closeOnDesktop = (e: MediaQueryList | MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    closeOnDesktop(mq);
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, sectionId: string | null) => {
      if (!sectionId) return;

      e.preventDefault();
      setOpen(false);

      if (isHome) {
        scrollToSection(sectionId);
        window.history.pushState(null, "", `/#${sectionId}`);
      } else {
        router.push(`/#${sectionId}`);
      }
    },
    [isHome, router]
  );

  return (
    <header className={styles.header}>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={styles.nav}
      >
        <Link href="/" className={styles.logoLink}>
          <span className={styles.logoIcon}>
            <Sparkles size={16} />
          </span>
          <span>
            Renta<span className={styles.logoAccent}>Editor</span>
          </span>
        </Link>

        <ul className={styles.navList}>
          {NAV_LINKS.map(({ href, label, sectionId }) => (
            <li key={href}>
              <Link
                href={sectionId && isHome ? `#${sectionId}` : sectionId ? `/${href}` : href}
                onClick={(e) => sectionId && handleNavClick(e, href, sectionId)}
                className={cn(
                  styles.navLink,
                  sectionId
                    ? styles.navLinkMuted
                    : pathname === href
                      ? styles.navLinkActive
                      : styles.navLinkMuted
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.desktopActions}>
          <Link href="/login" className={styles.loginLink}>
            Login
          </Link>
          <Link
            href="#waitlist"
            onClick={(e) => handleNavClick(e, "#waitlist", "waitlist")}
            className={styles.waitlistLink}
          >
            Join Waitlist
          </Link>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={styles.mobileMenu}
        >
          {NAV_LINKS.map(({ href, label, sectionId }) => (
            <Link
              key={href}
              href={sectionId ? (isHome ? `#${sectionId}` : `/${href}`) : href}
              className={styles.mobileLink}
              onClick={(e) => {
                if (sectionId) handleNavClick(e, href, sectionId);
                else setOpen(false);
              }}
            >
              {label}
            </Link>
          ))}
          <div className={styles.mobileActions}>
            <Link
              href="/login"
              className={styles.mobileLoginLink}
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
            <Link
              href={isHome ? "#waitlist" : "/#waitlist"}
              className={styles.mobileWaitlistLink}
              onClick={(e) => handleNavClick(e, "#waitlist", "waitlist")}
            >
              Join Waitlist
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
