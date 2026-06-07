"use client";

import { EditorNavPanel } from "./editor-nav-panel";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import styles from "./editor-mobile-drawer.module.scss";

interface EditorMobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function EditorMobileDrawer({ open, onClose }: EditorMobileDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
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
              <Link
                href="/editor/dashboard"
                onClick={onClose}
                className={styles.brandLink}
              >
                <span className={styles.logoIcon}>
                  <Sparkles size={16} />
                </span>
                <div>
                  <p className={styles.brandTitle}>RentaEditor</p>
                  <p className={styles.brandSubtitle}>Editor Studio</p>
                </div>
              </Link>
              <button
                type="button"
                onClick={onClose}
                className={styles.closeButton}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className={styles.navWrapper}>
              <EditorNavPanel onNavigate={onClose} showBrand={false} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
