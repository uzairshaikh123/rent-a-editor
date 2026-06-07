"use client";

import { EditorCard } from "@/components/marketing/editor-card";
import { Button } from "@/components/ui/button";
import { MessageEditorButton } from "@/features/chat/components/message-editor-button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  getFavoriteEditorIds,
  toggleFavoriteEditor,
} from "@/lib/storage/creator";
import { MOCK_EDITORS } from "@/lib/mock/editors";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./favorites-list.module.scss";

export function FavoritesList() {
  const [favoriteIds, setFavoriteIds] = useState(() => getFavoriteEditorIds());
  const editors = MOCK_EDITORS.filter((e) => favoriteIds.includes(e.id));

  const remove = (id: string) => {
    setFavoriteIds(toggleFavoriteEditor(id));
  };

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
              onClick={() => remove(editor.id)}
              className={styles.removeBtn}
              aria-label="Remove favorite"
            >
              <Heart size={16} className={styles.heartFilled} />
            </button>
            <MessageEditorButton
              size="sm"
              className={styles.hireBtn}
              otherUserEmail={editor.userEmail}
              label="Message & hire"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
