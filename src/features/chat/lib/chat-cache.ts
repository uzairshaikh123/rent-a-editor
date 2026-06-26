import type { ChatMessage, Conversation } from "@/types";
import type { QueryClient } from "@tanstack/react-query";
import { chatQueryKeys } from "@/features/chat/constants/query-keys";

export function appendChatMessage(
  queryClient: QueryClient,
  conversationId: string,
  message: ChatMessage
) {
  queryClient.setQueryData<ChatMessage[]>(
    chatQueryKeys.messages(conversationId),
    (current = []) => {
      if (current.some((item) => item.id === message.id)) return current;
      return [...current, message];
    }
  );
}

export function updateConversationPreview(
  queryClient: QueryClient,
  conversationId: string,
  message: ChatMessage
) {
  queryClient.setQueryData<Conversation[]>(
    chatQueryKeys.conversations(),
    (current = []) => {
      const next = current.map((conversation) => {
        if (conversation.id !== conversationId) return conversation;
        return {
          ...conversation,
          lastMessage: message.content,
          lastMessageAt: message.timestamp,
          messages: [message],
        };
      });

      return next.sort(
        (a, b) =>
          new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
      );
    }
  );
}

export function updateParticipantPresence(
  queryClient: QueryClient,
  userId: string,
  online: boolean
) {
  queryClient.setQueryData<Conversation[]>(
    chatQueryKeys.conversations(),
    (current = []) =>
      current.map((conversation) =>
        conversation.participantId === userId
          ? { ...conversation, online }
          : conversation
      )
  );
}
