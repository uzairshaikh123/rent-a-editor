import { CreatorChat } from "@/features/creator/chat/creator-chat";
import { Suspense } from "react";
import styles from "./page.module.scss";

export const metadata = { title: "Messages | RentaEditor Creator" };

export default function CreatorChatPage() {
  return (
    <Suspense fallback={<div className={styles.fallback}>Loading…</div>}>
      <CreatorChat />
    </Suspense>
  );
}
