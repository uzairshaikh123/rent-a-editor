"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingNavbar } from "@/components/marketing/marketing-navbar";
import { PageGlow } from "@/components/marketing/section";
import { MOCK_EDITORS } from "@/lib/mock/editors";
import { cn } from "@/lib/utils/cn";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, Suspense } from "react";
import styles from "./editors-browse.module.scss";

function EditorsBrowseContent() {
  const searchParams = useSearchParams();
  const nicheParam = searchParams.get("niche") ?? "";
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState(nicheParam || "All");
  const [sort, setSort] = useState<"rating" | "price" | "price-desc">("rating");

  const filtered = useMemo(() => {
    let list = [...MOCK_EDITORS];
    if (niche !== "All") {
      list = list.filter((e) => e.niche.toLowerCase().includes(niche.toLowerCase()));
    }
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
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [search, niche, sort]);

  const niches = ["All", ...new Set(MOCK_EDITORS.map((e) => e.niche))];

  return (
    <div className={styles.page}>
      <PageGlow />
      <MarketingNavbar />

      <div className={styles.content}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>
            Browse verified editors
          </h1>
          <p className={styles.subtitle}>
            Filter by niche, budget, and ratings. Every editor is mobile-first and portfolio-vetted.
          </p>
        </motion.div>

        <div className={styles.filters}>
          <div className={styles.searchWrap}>
            <Search className={styles.searchIcon} size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search editors or niches..."
              className={styles.searchInput}
            />
          </div>
          <div className={styles.sortWrap}>
            <SlidersHorizontal size={18} className={styles.sortIcon} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className={styles.sortSelect}
            >
              <option value="rating" className={styles.option}>Top rated</option>
              <option value="price" className={styles.option}>Price: low to high</option>
              <option value="price-desc" className={styles.option}>Price: high to low</option>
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

        <p className={styles.resultCount}>{filtered.length} editors found</p>

        <div className={styles.grid}>
          {filtered.map((editor, i) => (
            <EditorCard key={editor.id} editor={editor} index={i} />
          ))}
        </div>
      </div>

      <MarketingFooter />
    </div>
  );
}

export function EditorsBrowse() {
  return (
    <Suspense fallback={<div className={styles.fallback} />}>
      <EditorsBrowseContent />
    </Suspense>
  );
}
