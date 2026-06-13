"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { MessageEditorButton } from "@/features/chat/components/message-editor-button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  useEditorsQuery,
  useFavoritesQuery,
  useToggleFavoriteMutation,
} from "@/features/editors/hooks/use-editors";
import { Heart, Loader2 } from "lucide-react";
import Link from "next/link";
import styles from "./favorites-list.module.scss";

export function FavoritesList() {
  const { data: favoriteIds = [], isLoading: favLoading } = useFavoritesQuery();
  const { data: allEditors = [], isLoading: editorsLoading } = useEditorsQuery();
  const toggleFavorite = useToggleFavoriteMutation();

  const editors = allEditors.filter((e) => favoriteIds.includes(e.id));
  const isLoading = favLoading || editorsLoading;

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <Loader2 size={18} className={styles.spinner} />
        Loading favorites…
      </div>
    );
  }

  if (editors.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="No favorites yet"
        description="Save editors you love while browsing — they'll show up here for quick hiring."
        action={
          <Link href="/creator/editors">
            <Button>Browse editors</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <p className={styles.count}>
        {editors.length} saved editor{editors.length !== 1 ? "s" : ""}
      </p>
      <div className={styles.grid}>
        {editors.map((editor, i) => (
          <div key={editor.id} className={styles.cardWrapper}>
            <EditorCard editor={editor} index={i} />
            <button
              type="button"
              onClick={() => toggleFavorite.mutate(editor.id)}
              className={styles.removeBtn}
              aria-label="Remove favorite"
            >
              <Heart size={16} className={styles.heartFilled} />
            </button>
            <MessageEditorButton
              size="sm"
              className={styles.hireBtn}
              otherUserId={editor.id}
              label="Message & hire"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
