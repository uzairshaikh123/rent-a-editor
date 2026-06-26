import type { ChatMessage } from "@/types";

export type ChatSocketServerEvent =
  | {
      type: "chat:message";
      conversationId: string;
      message: ChatMessage;
    }
  | {
      type: "chat:presence";
      userId: string;
      online: boolean;
    }
  | { type: "chat:connected"; userId: string };

export function parseChatSocketEvent(raw: string): ChatSocketServerEvent | null {
  try {
    const data = JSON.parse(raw) as ChatSocketServerEvent;
    if (!data?.type?.startsWith("chat:")) return null;
    return data;
  } catch {
    return null;
  }
}
