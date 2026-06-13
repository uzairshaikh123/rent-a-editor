import { BrandLogo } from "@/components/brand/brand-logo";
import Link from "next/link";
import styles from "./marketing-footer.module.scss";

const FOOTER_LINKS = {
  Product: [
    { href: "/editors", label: "Browse Editors" },
    { href: "/#how-it-works", label: "How it Works" },
    { href: "/#features", label: "Features" },
    { href: "/help", label: "Help Center" },
  ],
  Editors: [
    { href: "/signup", label: "Become Editor" },
    { href: "/verification", label: "Get Verified" },
    { href: "/editor/dashboard", label: "Editor Studio" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/help", label: "Help Center" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/refunds", label: "Refund Policy" },
  ],
};

export function MarketingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <BrandLogo variant="footer" showWordmark />
            <p className={styles.tagline}>
              The marketplace for verified mobile video editors. Built for the creator economy.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className={styles.columnTitle}>{title}</h4>
              <ul className={styles.linkList}>
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className={styles.link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© 2026 Rent a Editor. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="/privacy" className={styles.legalLink}>
              Privacy
            </Link>
            <Link href="/terms" className={styles.legalLink}>
              Terms
            </Link>
            <Link href="/cookies" className={styles.legalLink}>
              Cookies
            </Link>
            <Link href="/contact" className={styles.legalLink}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
