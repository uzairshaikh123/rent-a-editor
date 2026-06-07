"use client";

import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import styles from "./section.module.scss";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  badge?: string;
  title?: string;
  description?: string;
}

export function Section({ id, children, className, badge, title, description }: SectionProps) {
  return (
    <section id={id} className={cn(styles.section, className)}>
      <div className={styles.container}>
        {(badge || title) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={styles.header}
          >
            {badge && (
              <span className={styles.badge}>
                {badge}
              </span>
            )}
            {title && (
              <h2 className={styles.title}>
                {title}
              </h2>
            )}
            {description && (
              <p className={styles.description}>{description}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageGlow() {
  return (
    <>
      <div className={styles.pageGlowPrimary} />
      <div
        className={styles.pageGlowGrid}
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
    </>
  );
}
