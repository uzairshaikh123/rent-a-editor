"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { MessageEditorButton } from "@/features/chat/components/message-editor-button";
import {
  useEditorsQuery,
  useFavoritesQuery,
  useToggleFavoriteMutation,
} from "@/features/editors/hooks/use-editors";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Heart, Loader2, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./creator-browse-editors.module.scss";

export function CreatorBrowseEditors() {
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState("All");
  const [sort, setSort] = useState<"rating" | "price" | "delivery">("rating");
  const { data: editors = [], isLoading } = useEditorsQuery();
  const { data: favoriteIds = [] } = useFavoritesQuery();
  const toggleFavorite = useToggleFavoriteMutation();

  const niches = ["All", ...new Set(editors.map((e) => e.niche))];

  const filtered = useMemo(() => {
    let list = [...editors];
    if (niche !== "All") list = list.filter((e) => e.niche === niche);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.niche.toLowerCase().includes(q)
      );
    }
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "price") list.sort((a, b) => a.price - b.price);
    if (sort === "delivery")
      list.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
    return list;
  }, [editors, search, niche, sort]);

  const toggleFav = (id: string) => {
    toggleFavorite.mutate(id);
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading editors…
      </div>
    );
  }

  return (
    <div>
      <p className={styles.description}>
        Browse verified editors by niche, rating, and price. Favorite profiles to
        hire faster on your next project.
      </p>

      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="search"
            placeholder="Search by name or niche…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filters}>
          <SlidersHorizontal size={16} className={styles.filterIcon} />
          <select
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className={styles.select}
          >
            {niches.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className={styles.select}
          >
            <option value="rating">Top rated</option>
            <option value="price">Lowest price</option>
            <option value="delivery">Fastest delivery</option>
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((editor, i) => (
          <motion.div
            key={editor.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={styles.cardWrap}
          >
            <button
              type="button"
              onClick={() => toggleFav(editor.id)}
              className={cn(
                styles.favBtn,
                favoriteIds.includes(editor.id) && styles.favBtnActive
              )}
              aria-label="Toggle favorite"
            >
              <Heart
                size={16}
                fill={favoriteIds.includes(editor.id) ? "currentColor" : "none"}
              />
            </button>
            <Link href={`/editor/${editor.id}`}>
              <EditorCard editor={editor} index={i} />
            </Link>
            <MessageEditorButton otherUserId={editor.id} label="Message" />
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={styles.empty}>No editors match your filters.</p>
      )}

      <div className={styles.footer}>
        <Link href="/creator/post">
          <Button>Post a project to hire</Button>
        </Link>
      </div>
    </div>
  );
}
