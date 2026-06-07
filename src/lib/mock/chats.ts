import type { Conversation } from "@/types";

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "chat-1",
    participantId: "creator-1",
    participantName: "Aanya Kapoor",
    lastMessage: "First cut ready 🔥",
    lastMessageAt: "2026-05-30T10:30:00Z",
    unread: 2,
    online: true,
    messages: [
      {
        id: "m1",
        senderId: "creator-1",
        senderName: "Aanya Kapoor",
        content: "Hey! Excited to work with you on the podcast reels.",
        timestamp: "2026-05-29T14:00:00Z",
      },
      {
        id: "m2",
        senderId: "editor-demo",
        senderName: "You",
        content: "Thanks Aanya! I'll share a style reference by tonight.",
        timestamp: "2026-05-29T14:15:00Z",
      },
      {
        id: "m3",
        senderId: "creator-1",
        senderName: "Aanya Kapoor",
        content: "First cut ready 🔥",
        timestamp: "2026-05-30T10:30:00Z",
      },
    ],
  },
  {
    id: "chat-2",
    participantId: "creator-2",
    participantName: "Rohan Verma",
    lastMessage: "Can you add more zoom transitions?",
    lastMessageAt: "2026-05-29T18:45:00Z",
    unread: 0,
    online: false,
    messages: [
      {
        id: "m4",
        senderId: "creator-2",
        senderName: "Rohan Verma",
        content: "Can you add more zoom transitions?",
        timestamp: "2026-05-29T18:45:00Z",
      },
    ],
  },
  {
    id: "chat-3",
    participantId: "creator-3",
    participantName: "Sneha Reddy",
    lastMessage: "Approved! Payment sent 💜",
    lastMessageAt: "2026-05-28T09:20:00Z",
    unread: 0,
    online: true,
    messages: [
      {
        id: "m5",
        senderId: "creator-3",
        senderName: "Sneha Reddy",
        content: "Approved! Payment sent 💜",
        timestamp: "2026-05-28T09:20:00Z",
      },
    ],
  },
];
