"use client";

import { chatApi } from "@/features/chat/api/chat.api";
import {
  appendChatMessage,
  updateConversationPreview,
} from "@/features/chat/lib/chat-cache";
import { chatQueryKeys } from "@/features/chat/constants/query-keys";
import { ApiError } from "@/lib/api/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useConversationsQuery() {
  return useQuery({
    queryKey: chatQueryKeys.conversations(),
    queryFn: async () => {
      const { conversations } = await chatApi.listConversations();
      return conversations;
    },
    retry: (failureCount, error) => {
      if (error instanceof ApiError && (error.status === 401 || error.status === 429)) {
        return false;
      }
      return failureCount < 1;
    },
  });
}

export function useMessagesQuery(conversationId: string | null) {
  return useQuery({
    queryKey: chatQueryKeys.messages(conversationId ?? ""),
    queryFn: async () => {
      if (!conversationId) return [];
      const { messages } = await chatApi.getMessages(conversationId);
      return messages;
    },
    enabled: !!conversationId,
  });
}

export function useSendMessageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ conversationId, content }: { conversationId: string; content: string }) =>
      chatApi.sendMessage(conversationId, content),
    onSuccess: ({ message }, vars) => {
      appendChatMessage(queryClient, vars.conversationId, message);
      updateConversationPreview(queryClient, vars.conversationId, message);
    },
  });
}

export function useCreateConversationMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      otherUserId?: string;
      otherUserEmail?: string;
      projectId?: string;
    }) => chatApi.createConversation(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatQueryKeys.conversations() });
    },
  });
}

