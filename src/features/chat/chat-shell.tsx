"use client";

import { Button } from "@/components/ui/button";
import {
  useConversationsQuery,
  useMessagesQuery,
  useSendMessageMutation,
} from "@/features/chat/hooks/use-chat";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Loader2,
  MessageCircle,
  Search,
  Send,
  Smile,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./chat-shell.module.scss";

function formatListTime(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  if (isToday) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
}

function formatMessageTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

interface ChatShellProps {
  subtitle: string;
  backHref?: string;
  backLabel?: string;
}

export function ChatShell({
  subtitle,
  backHref = "/creator/dashboard",
  backLabel = "Back to dashboard",
}: ChatShellProps) {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const initialConversationId = searchParams.get("conversation");

  const { data: conversations = [], isLoading: loadingConversations } =
    useConversationsQuery();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"list" | "thread">("list");
  const bottomRef = useRef<HTMLDivElement>(null);
  const appliedInitialRef = useRef(false);

  const { data: messages = [], isLoading: loadingMessages } =
    useMessagesQuery(view === "thread" ? activeId : null);
  const sendMutation = useSendMessageMutation();

  const active = conversations.find((c) => c.id === activeId);

  const filteredConversations = conversations.filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      c.participantName.toLowerCase().includes(q) ||
      c.lastMessage?.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (loadingConversations || appliedInitialRef.current) return;
    if (
      initialConversationId &&
      conversations.some((c) => c.id === initialConversationId)
    ) {
      setActiveId(initialConversationId);
      setView("thread");
      appliedInitialRef.current = true;
    }
  }, [conversations, loadingConversations, initialConversationId]);

  useEffect(() => {
    if (view === "thread") {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, view, activeId]);

  const selectConversation = (id: string) => {
    setActiveId(id);
    setView("thread");
  };

  const backToList = () => {
    setView("list");
  };

  const sendMessage = () => {
    if (!activeId || !message.trim() || sendMutation.isPending) return;
    sendMutation.mutate(
      { conversationId: activeId, content: message.trim() },
      { onSuccess: () => setMessage("") }
    );
  };

  return (
    <div className={styles.shell}>
      <AnimatePresence mode="wait">
        {view === "list" ? (
          <motion.aside
            key="list"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
            className={styles.listPanel}
          >
            <div className={styles.listHeader}>
              <Link href={backHref} className={styles.listBackBtn} aria-label={backLabel}>
                <ArrowLeft size={18} />
                <span className={styles.listBackLabel}>Back</span>
              </Link>
              <p className={styles.listSubtitle}>{subtitle}</p>
            </div>

            <div className={styles.searchWrap}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations"
                className={styles.searchInput}
                aria-label="Search conversations"
              />
            </div>

            <div className={styles.listBody}>
              {loadingConversations ? (
                <div className={styles.loadingChats}>
                  <Loader2 size={16} className={styles.spinner} />
                  Loading chats…
                </div>
              ) : filteredConversations.length === 0 ? (
                <div className={styles.emptyChats}>
                  <MessageCircle size={28} className={styles.emptyIcon} />
                  <p>{search ? "No matches found" : "No conversations yet"}</p>
                  <p className={styles.emptyHint}>
                    {search
                      ? "Try a different name or message."
                      : "Message someone from a project to start chatting."}
                  </p>
                </div>
              ) : (
                filteredConversations.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectConversation(c.id)}
                    className={styles.conversationBtn}
                  >
                    <div className={styles.avatarWrapper}>
                      <div className={styles.avatar}>
                        {c.participantAvatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.participantAvatar}
                            alt=""
                            className={styles.avatarImg}
                          />
                        ) : (
                          c.participantName[0]
                        )}
                      </div>
                      {c.online && <span className={styles.onlineDot} />}
                    </div>
                    <div className={styles.conversationInfo}>
                      <div className={styles.conversationTop}>
                        <p className={styles.participantName}>{c.participantName}</p>
                        <span className={styles.messageTime}>
                          {formatListTime(c.lastMessageAt)}
                        </span>
                      </div>
                      <div className={styles.conversationBottom}>
                        <p className={styles.lastMessage}>
                          {c.lastMessage || "No messages yet"}
                        </p>
                        {c.unread > 0 && (
                          <span className={styles.unreadBadge}>{c.unread}</span>
                        )}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.aside>
        ) : active ? (
          <motion.div
            key={`thread-${active.id}`}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.18 }}
            className={styles.threadPanel}
          >
            <div className={styles.threadHeader}>
              <button
                type="button"
                onClick={backToList}
                className={styles.backBtn}
                aria-label="Back to conversations"
              >
                <ArrowLeft size={20} />
              </button>
              <div className={styles.headerAvatarWrapper}>
                <div className={styles.headerAvatar}>
                  {active.participantAvatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={active.participantAvatar}
                      alt=""
                      className={styles.avatarImg}
                    />
                  ) : (
                    active.participantName[0]
                  )}
                </div>
                {active.online && <span className={styles.headerOnlineDot} />}
              </div>
              <div className={styles.headerInfo}>
                <p className={styles.headerName}>{active.participantName}</p>
                <p className={styles.headerStatus}>
                  {active.online ? "online" : "last seen recently"}
                </p>
              </div>
            </div>

            <div className={styles.messagesArea}>
              {loadingMessages ? (
                <div className={styles.loadingMessages}>
                  <Loader2 size={16} className={styles.spinner} />
                  Loading messages…
                </div>
              ) : messages.length === 0 ? (
                <p className={styles.emptyMessages}>
                  Say hello to {active.participantName}
                </p>
              ) : (
                <AnimatePresence>
                  {messages.map((msg) => {
                    const isMe = msg.senderId === user?.id;
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          styles.messageRow,
                          isMe ? styles.messageRowMe : styles.messageRowOther
                        )}
                      >
                        <div
                          className={cn(
                            styles.messageBubble,
                            isMe
                              ? styles.messageBubbleMe
                              : styles.messageBubbleOther
                          )}
                        >
                          <p className={styles.messageContent}>{msg.content}</p>
                          <p
                            className={cn(
                              styles.messageTimestamp,
                              isMe ? styles.timestampMe : styles.timestampOther
                            )}
                          >
                            {formatMessageTime(msg.timestamp)}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
              <div ref={bottomRef} />
            </div>

            <div className={styles.inputBar}>
              <div className={styles.inputWrap}>
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !e.shiftKey && sendMessage()
                  }
                  placeholder="Type a message"
                  className={styles.messageInput}
                />
                <button
                  type="button"
                  className={styles.iconBtn}
                  aria-label="Emoji"
                >
                  <Smile size={20} />
                </button>
              </div>
              <Button
                size="sm"
                onClick={sendMessage}
                disabled={!message.trim() || sendMutation.isPending}
                className={styles.sendBtn}
              >
                {sendMutation.isPending ? (
                  <Loader2 size={16} className={styles.sendSpinner} />
                ) : (
                  <Send size={16} />
                )}
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
