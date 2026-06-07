"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getFeaturedEditorIds, toggleFeaturedEditor } from "@/lib/storage/admin";
import { MOCK_EDITORS } from "@/lib/mock/editors";
import { cn } from "@/lib/utils/cn";
import { Star } from "lucide-react";
import { useState } from "react";
import styles from "./admin-featured.module.scss";

export function AdminFeatured() {
  const [featured, setFeatured] = useState(() => getFeaturedEditorIds());

  const toggle = (id: string) => {
    setFeatured(toggleFeaturedEditor(id));
  };

  return (
    <div>
      <p className={styles.description}>
        Choose editors to highlight on the homepage and browse page.
      </p>
      <div className={styles.grid}>
        {MOCK_EDITORS.map((editor) => {
          const isFeatured = featured.includes(editor.id);
          return (
            <Card
              key={editor.id}
              glass
              className={cn(isFeatured && styles.cardFeatured)}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardUser}>
                  <div className={styles.avatar}>
                    {editor.avatar}
                  </div>
                  <div>
                    <p className={styles.editorName}>{editor.name}</p>
                    <p className={styles.editorNiche}>{editor.niche}</p>
                  </div>
                </div>
                <Badge type={editor.badge} />
              </div>
              <p className={styles.bio}>{editor.bio}</p>
              <Button
                variant={isFeatured ? "primary" : "outline"}
                size="sm"
                className={styles.toggleBtn}
                onClick={() => toggle(editor.id)}
              >
                <Star size={14} className={isFeatured ? styles.starFilled : ""} />
                {isFeatured ? "Featured" : "Add to featured"}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
