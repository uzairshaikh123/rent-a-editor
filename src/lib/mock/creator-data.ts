import type { Conversation, Notification, Project } from "@/types";

export const DEMO_CREATOR_ID = "creator-demo";

export const MOCK_CREATOR_PROJECTS: Project[] = [
  {
    id: "cp-1",
    title: "Podcast Reel Pack (15 clips)",
    description: "Turn 45-min podcast episodes into vertical reels with subtitles.",
    budget: 4000,
    deadline: "2026-06-12",
    editingStyle: "Clean, subtitle-heavy",
    platform: "Instagram Reels",
    niche: "Podcast",
    creatorName: "Aanya Kapoor",
    status: "active",
    assignedEditorId: "editor-demo",
    videoCount: 15,
    revisionsAllowed: 2,
    aspectRatio: "9:16 (vertical)",
    clipDuration: "60 sec",
    subtitleStyle: "Burned-in captions",
  },
  {
    id: "cp-2",
    title: "Product Launch Reel",
    description: "Premium product showcase reel with brand colors.",
    budget: 3500,
    deadline: "2026-06-15",
    editingStyle: "Premium / commercial",
    platform: "Instagram Reels",
    niche: "Commercial",
    creatorName: "Aanya Kapoor",
    status: "delivered",
    assignedEditorId: "editor-demo",
  },
  {
    id: "cp-3",
    title: "Weekly Vlog Highlights",
    description: "5-min vlog cut down to 60s Shorts with hooks.",
    budget: 1800,
    deadline: "2026-06-08",
    editingStyle: "Fast cuts",
    platform: "YouTube Shorts",
    niche: "Travel",
    creatorName: "Aanya Kapoor",
    status: "completed",
    assignedEditorId: "editor-demo",
  },
  {
    id: "cp-4",
    title: "Fitness Motivation Series",
    description: "Before/after transformation shorts with text overlays.",
    budget: 2200,
    deadline: "2026-06-20",
    editingStyle: "Motivational",
    platform: "TikTok",
    niche: "Fitness",
    creatorName: "Aanya Kapoor",
    status: "pending",
  },
];

export const MOCK_CREATOR_FAVORITES = ["1", "3", "6", "10"];

export const MOCK_CREATOR_NOTIFICATIONS: Notification[] = [
  {
    id: "cn1",
    title: "Delivery ready",
    message: "Aarav submitted your Podcast Reel Pack — review now",
    read: false,
    createdAt: "2026-05-30T09:00:00Z",
    type: "project",
  },
  {
    id: "cn2",
    title: "Editor accepted",
    message: "Kavya accepted your Product Launch Reel project",
    read: false,
    createdAt: "2026-05-29T14:00:00Z",
    type: "project",
  },
  {
    id: "cn3",
    title: "New message",
    message: "First cut ready 🔥 — Aarav Sharma",
    read: true,
    createdAt: "2026-05-30T10:30:00Z",
    type: "chat",
  },
  {
    id: "cn4",
    title: "Payment processed",
    message: "₹1,800 paid for Weekly Vlog Highlights",
    read: true,
    createdAt: "2026-05-27T11:00:00Z",
    type: "payment",
  },
];

export const MOCK_CREATOR_CHATS: Conversation[] = [
  {
    id: "cchat-1",
    participantId: "editor-demo",
    participantName: "Aarav Sharma",
    lastMessage: "First cut ready 🔥",
    lastMessageAt: "2026-05-30T10:30:00Z",
    unread: 1,
    online: true,
    messages: [
      {
        id: "cm1",
        senderId: "creator-demo",
        senderName: "You",
        content: "Hey Aarav! Excited for the podcast reel pack.",
        timestamp: "2026-05-28T10:00:00Z",
      },
      {
        id: "cm2",
        senderId: "editor-demo",
        senderName: "Aarav Sharma",
        content: "Got it! I'll share a style reference tonight.",
        timestamp: "2026-05-28T14:00:00Z",
      },
      {
        id: "cm3",
        senderId: "editor-demo",
        senderName: "Aarav Sharma",
        content: "First cut ready 🔥",
        timestamp: "2026-05-30T10:30:00Z",
      },
    ],
  },
  {
    id: "cchat-2",
    participantId: "editor-2",
    participantName: "Kavya Reddy",
    lastMessage: "Sent revision notes for clip 3",
    lastMessageAt: "2026-05-29T16:00:00Z",
    unread: 0,
    online: false,
    messages: [
      {
        id: "cm4",
        senderId: "editor-2",
        senderName: "Kavya Reddy",
        content: "Sent revision notes for clip 3",
        timestamp: "2026-05-29T16:00:00Z",
      },
    ],
  },
];
