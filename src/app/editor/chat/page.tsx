import { EditorChat } from "@/features/editor/chat/editor-chat";
import { VerificationLockGate } from "@/features/editor/verification/verification-lock-gate";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = {
  title: "Messages | RentaEditor Editor",
};

export default function EditorChatPage() {
  return (
    <VerificationLockGate sectionLabel="Messages">
      <Suspense fallback={<div className={styles.fallback}>Loading…</div>}>
        <EditorChat />
      </Suspense>
    </VerificationLockGate>
  );
}
