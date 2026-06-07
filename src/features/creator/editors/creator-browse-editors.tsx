"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { MessageEditorButton } from "@/features/chat/components/message-editor-button";
import {
  getFavoriteEditorIds,
  toggleFavoriteEditor,
} from "@/lib/storage/creator";
import { MOCK_EDITORS } from "@/lib/mock/editors";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Heart, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./creator-browse-editors.module.scss";

export function CreatorBrowseEditors() {
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState("All");
  const [sort, setSort] = useState<"rating" | "price" | "delivery">("rating");
  const [favorites, setFavorites] = useState<string[]>(() => getFavoriteEditorIds());

  const niches = ["All", ...new Set(MOCK_EDITORS.map((e) => e.niche))];

  const filtered = useMemo(() => {
    let list = [...MOCK_EDITORS];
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
  }, [search, niche, sort]);

  const toggleFav = (id: string) => {
    setFavorites(toggleFavoriteEditor(id));
  };

  return (
    <div>
      <p className={styles.description}>
        Filter by niche, budget, ratings, and delivery speed. Hire verified editors
        for your projects.
      </p>

      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search editors..."
            className={styles.searchInput}
          />
        </div>
        <div className={styles.sortRow}>
          <SlidersHorizontal size={18} className={styles.sortIcon} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className={styles.sortSelect}
          >
            <option value="rating" className={styles.option}>Top rated</option>
            <option value="price" className={styles.option}>Lowest price</option>
            <option value="delivery" className={styles.option}>Fastest delivery</option>
          </select>
        </div>
      </div>

      <div className={styles.nicheFilters}>
        {niches.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setNiche(n)}
            className={cn(
              styles.nicheBtn,
              niche === n ? styles.nicheBtnActive : styles.nicheBtnInactive
            )}
          >
            {n}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((editor, i) => (
          <div key={editor.id} className={styles.cardWrapper}>
            <EditorCard editor={editor} index={i} />
            <button
              type="button"
              onClick={() => toggleFav(editor.id)}
              className={cn(
                styles.favBtn,
                favorites.includes(editor.id)
                  ? styles.favBtnActive
                  : styles.favBtnInactive
              )}
              aria-label="Toggle favorite"
            >
              <Heart
                size={16}
                className={favorites.includes(editor.id) ? styles.heartFilled : ""}
              />
            </button>
            <div className={styles.actionRow}>
              <Link href={`/editors/${editor.id}`} className={styles.actionLink}>
                <Button variant="outline" size="sm" className={styles.viewBtn}>
                  View profile
                </Button>
              </Link>
              <MessageEditorButton
                size="sm"
                className={styles.hireBtn}
                otherUserEmail={editor.userEmail}
                label="Message"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
