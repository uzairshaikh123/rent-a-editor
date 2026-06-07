import { apiFetch } from "@/lib/api/client";
import type { ChatMessage, Conversation } from "@/types";

export const chatApi = {
  listConversations: () => apiFetch<{ conversations: Conversation[] }>("/chats"),

  createConversation: (input: {
    otherUserId?: string;
    otherUserEmail?: string;
    projectId?: string;
  }) =>
    apiFetch<{ conversationId: string }>("/chats", {
      method: "POST",
      body: JSON.stringify(input),
    }),

  getMessages: (conversationId: string) =>
    apiFetch<{ messages: ChatMessage[] }>(`/chats/${conversationId}/messages`),

  sendMessage: (conversationId: string, content: string) =>
    apiFetch<{ message: ChatMessage }>(`/chats/${conversationId}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
    }),
};
