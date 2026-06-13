"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { EditorNavPanel } from "./editor-nav-panel";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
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
              <BrandLogo
                variant="sidebar"
                href="/editor/dashboard"
                subtitle="Editor Studio"
                onClick={onClose}
              />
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
