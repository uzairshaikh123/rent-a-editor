"use client";

import { ChatShell } from "@/features/chat/chat-shell";

export function EditorChat() {
  return (
    <ChatShell
      subtitle="Chat with creators on your active projects."
      backHref="/editor/dashboard"
    />
  );
}
