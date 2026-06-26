"use client";

import { Badge } from "@/components/ui/badge";
import { getEditorCardThumbs, type MarketplaceEditor } from "@/lib/mock/editors";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Link from "next/link";
import styles from "./editor-card.module.scss";

export function EditorCard({ editor, index = 0 }: { editor: MarketplaceEditor; index?: number }) {
  const thumbs = getEditorCardThumbs(editor);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/editors/${editor.id}`}>
        <article className={styles.article}>
          <div className={styles.glow} />

          <div className={styles.header}>
            <div className={styles.profile}>
              <div className={styles.avatar}>
                {editor.avatar}
              </div>
              <div>
                <h3 className={styles.name}>{editor.name}</h3>
                <p className={styles.meta}>
                  <Star size={12} className={styles.star} />
                  {editor.rating} · {editor.niche}
                </p>
              </div>
            </div>
            <Badge type={editor.badge} />
          </div>

          <div className={styles.thumbs}>
            {thumbs.map((thumb, i) => (
              <div
                key={i}
                className={cn(styles.thumb, thumb)}
              />
            ))}
          </div>

          <div className={styles.footer}>
            <div>
              <p className={styles.priceLabel}>Starting at</p>
              <p className={styles.price}>₹{editor.price}</p>
            </div>
            <span className={styles.hireBtn}>
              Hire
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
