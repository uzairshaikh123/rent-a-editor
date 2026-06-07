import { EditorChat } from "@/features/editor/chat/editor-chat";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = {
  title: "Messages | RentaEditor Editor",
};

export default function EditorChatPage() {
  return (
    <Suspense fallback={<div className={styles.fallback}>Loading…</div>}>
      <EditorChat />
    </Suspense>
  );
}
