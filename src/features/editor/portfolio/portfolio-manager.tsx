"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import {
  useAddPortfolioItemMutation,
  useEditorOnboardingQuery,
  useRemovePortfolioItemMutation,
  useUpdateEditorProfileMutation,
} from "@/features/editor/hooks/use-editor-onboarding";
import { cn } from "@/lib/utils/cn";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Loader2, Plus, Trash2, Share2, Video } from "lucide-react";
import { useState } from "react";
import styles from "./portfolio-manager.module.scss";

export function PortfolioManager() {
  const { data: profile, isLoading } = useEditorOnboardingQuery();
  const updateProfile = useUpdateEditorProfileMutation();
  const addItem = useAddPortfolioItemMutation();
  const removeItem = useRemovePortfolioItemMutation();
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");

  if (isLoading || !profile) {
    return (
      <div className={styles.loading}>
        <Loader2 className={styles.spinner} size={18} />
        Loading portfolio…
      </div>
    );
  }

  const handleAddItem = () => {
    if (!newTitle.trim() || !newUrl.trim()) return;
    addItem.mutate(
      {
        title: newTitle.trim(),
        url: newUrl.trim(),
        type:
          newUrl.includes("youtube") || newUrl.includes("instagram") ? "link" : "video",
      },
      {
        onSuccess: () => {
          setNewTitle("");
          setNewUrl("");
        },
      }
    );
  };

  return (
    <div>
      <PageHeader
        title="Portfolio"
        description="Add links to your best edits — YouTube, Instagram, Drive, or Vimeo. No file uploads."
        action={<Badge type={profile.badge} />}
      />

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <Card glass>
            <h3 className={styles.sectionTitle}>Profile links</h3>
            <div className={styles.linksSection}>
              <div className={styles.inputWrapper}>
                <Video className={styles.inputIcon} size={18} />
                <Input
                  className={styles.inputWithIcon}
                  placeholder="YouTube channel URL"
                  value={profile.youtubeUrl ?? ""}
                  onChange={(e) =>
                    updateProfile.mutate({ youtubeUrl: e.target.value })
                  }
                />
              </div>
              <div className={styles.inputWrapper}>
                <Share2 className={styles.inputIcon} size={18} />
                <Input
                  className={styles.inputWithIcon}
                  placeholder="Instagram profile URL"
                  value={profile.instagramUrl ?? ""}
                  onChange={(e) =>
                    updateProfile.mutate({ instagramUrl: e.target.value })
                  }
                />
              </div>
            </div>
          </Card>

          <Card glass>
            <h3 className={styles.sectionTitle}>Editing niches</h3>
            <div className={styles.nicheRow}>
              {["Shorts", "Gaming", "Podcast", "Travel", "Meme", "Commercial", "Fitness", "Music"].map(
                (niche) => {
                  const selected = profile.niches.includes(niche);
                  return (
                    <button
                      key={niche}
                      type="button"
                      onClick={() => {
                        const niches = selected
                          ? profile.niches.filter((n) => n !== niche)
                          : [...profile.niches, niche];
                        updateProfile.mutate({ niches });
                      }}
                      className={cn(
                        styles.nicheBtn,
                        selected ? styles.nicheBtnActive : styles.nicheBtnInactive
                      )}
                    >
                      {niche}
                    </button>
                  );
                }
              )}
            </div>
          </Card>

          <div className={styles.portfolioGrid}>
            <AnimatePresence>
              {profile.portfolioItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Card hover className={styles.portfolioCard}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        styles.thumbnail,
                        !item.thumbnail && styles.thumbnailDefault,
                        item.thumbnail
                      )}
                    >
                      <Link2 size={20} className={styles.thumbnailLinkIcon} />
                    </a>
                    <div className={styles.portfolioBody}>
                      <div className={styles.portfolioItemRow}>
                        <div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.portfolioTitle}
                          >
                            {item.title}
                          </a>
                          <p className={styles.portfolioMeta}>
                            <Link2 size={12} />
                            Sample link
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem.mutate(item.id)}
                          className={styles.removeBtn}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <Card glass className={styles.sidebar}>
          <h3 className={styles.addTitle}>
            <Plus size={18} /> Add sample link
          </h3>
          <div className={styles.addForm}>
            <Input
              label="Title"
              placeholder="e.g. Gaming montage reel"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <Input
              label="Sample link URL"
              placeholder="https://youtube.com/... or drive.google.com/..."
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
            />
            <Button
              className={styles.addBtn}
              onClick={handleAddItem}
              disabled={addItem.isPending}
            >
              Add link to portfolio
            </Button>
          </div>
          <div className={styles.tip}>
            <p className={styles.tipTitle}>Pro tip</p>
            Add 3–6 sample links. Creators hire editors with clear niche focus and easy-to-preview work.
          </div>
        </Card>
      </div>
    </div>
  );
}
