import type { Notification } from "@/types";

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "New project match",
    message: "Gaming Shorts project matches your niche — ₹2,500 budget",
    read: false,
    createdAt: "2026-05-30T08:00:00Z",
    type: "project",
  },
  {
    id: "n2",
    title: "Message from Aanya",
    message: "First cut ready 🔥",
    read: false,
    createdAt: "2026-05-30T10:30:00Z",
    type: "chat",
  },
  {
    id: "n3",
    title: "Verification update",
    message: "Your portfolio is under review — usually 24–48 hours",
    read: true,
    createdAt: "2026-05-28T12:00:00Z",
    type: "verification",
  },
  {
    id: "n4",
    title: "Payment received",
    message: "₹1,800 credited for Fitness Transformation Series",
    read: true,
    createdAt: "2026-05-27T16:00:00Z",
    type: "payment",
  },
];
