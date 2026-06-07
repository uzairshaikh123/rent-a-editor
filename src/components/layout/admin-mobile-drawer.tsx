"use client";

import { AdminNavPanel } from "./admin-nav-panel";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import styles from "./admin-mobile-drawer.module.scss";

export function AdminMobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.backdrop}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className={styles.aside}
          >
            <div className={styles.header}>
              <Link href="/admin/overview" onClick={onClose} className={styles.brandLink}>
                <span className={styles.logoIcon}>
                  <Sparkles size={16} />
                </span>
                <div>
                  <p className={styles.brandTitle}>RentaEditor</p>
                  <span className={styles.brandBadge}>Admin</span>
                </div>
              </Link>
              <button type="button" onClick={onClose} className={styles.closeButton}>
                <X size={22} />
              </button>
            </div>
            <div className={styles.navWrapper}>
              <AdminNavPanel onNavigate={onClose} showBrand={false} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
