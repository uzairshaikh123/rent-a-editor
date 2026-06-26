"use client";

import {
  appendChatMessage,
  updateConversationPreview,
  updateParticipantPresence,
} from "@/features/chat/lib/chat-cache";
import { parseChatSocketEvent } from "@/features/chat/lib/chat-socket.types";
import { chatQueryKeys } from "@/features/chat/constants/query-keys";
import { env } from "@/config/env";
import { useAuth } from "@/providers/auth-provider";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const AUTH_PAGES = new Set(["/login", "/signup", "/admin/login"]);
const MAX_RECONNECT_DELAY_MS = 30_000;

export function ChatSocketProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const reconnectAttemptRef = useRef(0);
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const shouldConnect = isAuthenticated && !AUTH_PAGES.has(pathname);
    if (!shouldConnect) {
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      socketRef.current?.close();
      socketRef.current = null;
      reconnectAttemptRef.current = 0;
      return;
    }

    let cancelled = false;

    const connect = () => {
      if (cancelled) return;

      const socket = new WebSocket(env.wsChatUrl);
      socketRef.current = socket;

      socket.onopen = () => {
        reconnectAttemptRef.current = 0;
        queryClient.invalidateQueries({ queryKey: chatQueryKeys.conversations() });
      };

      socket.onmessage = (event) => {
        const payload = parseChatSocketEvent(String(event.data));
        if (!payload) return;

        if (payload.type === "chat:message") {
          appendChatMessage(queryClient, payload.conversationId, payload.message);
          updateConversationPreview(
            queryClient,
            payload.conversationId,
            payload.message
          );
          return;
        }

        if (payload.type === "chat:presence") {
          updateParticipantPresence(queryClient, payload.userId, payload.online);
        }
      };

      socket.onclose = () => {
        socketRef.current = null;
        if (cancelled) return;

        const delay = Math.min(
          1000 * 2 ** reconnectAttemptRef.current,
          MAX_RECONNECT_DELAY_MS
        );
        reconnectAttemptRef.current += 1;
        reconnectTimerRef.current = window.setTimeout(connect, delay);
      };

      socket.onerror = () => {
        socket.close();
      };
    };

    connect();

    return () => {
      cancelled = true;
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      socketRef.current?.close();
      socketRef.current = null;
      reconnectAttemptRef.current = 0;
    };
  }, [isAuthenticated, pathname, queryClient]);

  return children;
}
