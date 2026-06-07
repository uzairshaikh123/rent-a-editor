import { cn } from "@/lib/utils/cn";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import styles from "./marketing-footer.module.scss";

const FOOTER_LINKS = {
  Product: [
    { href: "/editors", label: "Browse Editors" },
    { href: "/#how-it-works", label: "How it Works" },
    { href: "/#features", label: "Features" },
  ],
  Editors: [
    { href: "/signup", label: "Become Editor" },
    { href: "/verification", label: "Get Verified" },
    { href: "/editor/dashboard", label: "Editor Studio" },
  ],
  Company: [
    { href: "#", label: "About" },
    { href: "#", label: "Blog" },
    { href: "#", label: "Contact" },
  ],
};

export function MarketingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoLink}>
              <span className={styles.logoIcon}>
                <Sparkles size={16} />
              </span>
              RentaEditor
            </Link>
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
          <p className={styles.copyright}>© 2026 RentaEditor. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="#" className={styles.legalLink}>Privacy</Link>
            <Link href="#" className={styles.legalLink}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
