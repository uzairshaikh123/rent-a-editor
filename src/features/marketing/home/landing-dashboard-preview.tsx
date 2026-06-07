"use client";

import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import styles from "./landing-dashboard-preview.module.scss";

const EDITORS = [
  { name: "Aarav Sharma", rating: "4.3", niche: "Shorts", price: "₹500", avatar: "AS", thumbs: ["from-violet-900", "from-indigo-900", "from-purple-900"] },
  { name: "Kavya", rating: "4.7", niche: "Gaming", price: "₹750", avatar: "K", thumbs: ["from-fuchsia-900", "from-pink-900", "from-purple-900"] },
  { name: "Yash", rating: "4.5", niche: "Podcast", price: "₹600", avatar: "Y", thumbs: ["from-cyan-900", "from-teal-900", "from-blue-900"] },
];

export function LandingDashboardPreview() {
  return (
    <div className={styles.root}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className={styles.deliveryToast}
      >
        <span className={styles.checkIconWrap}>
          <Check size={12} />
        </span>
        Delivery approved
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
        className={styles.messageToast}
      >
        <div className={styles.messageHeader}>
          <span className={styles.messageIcon}>
            <MessageCircle size={14} />
          </span>
          New message from Aanya
        </div>
        <p className={styles.messagePreview}>First cut ready 🔥</p>
      </motion.div>

      <div className={styles.browser}>
        <div className={styles.chrome}>
          <div className={styles.dots}>
            <span className={styles.dotRed} />
            <span className={styles.dotYellow} />
            <span className={styles.dotGreen} />
          </div>
          <div className={styles.urlBar}>
            RentaEditor.app/dashboard
          </div>
        </div>
        <div className={styles.body}>
          {EDITORS.map((editor) => (
            <div
              key={editor.name}
              className={styles.editorCard}
            >
              <div className={styles.editorHeader}>
                <div className={styles.editorAvatar}>
                  {editor.avatar}
                </div>
                <div>
                  <p className={styles.editorName}>{editor.name}</p>
                  <p className={styles.editorMeta}>★ {editor.rating} · {editor.niche}</p>
                </div>
              </div>
              <div className={styles.thumbs}>
                {editor.thumbs.map((t, i) => (
                  <div key={i} className={cn(styles.thumb, t)} />
                ))}
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>{editor.price}</span>
                <span className={styles.hireBtn}>Hire</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
