import type {
  AdminUserRecord,
  Dispute,
  ModerationItem,
  Project,
  VerificationRequest,
} from "@/types";
import { MOCK_EDITORS } from "./editors";

export const ADMIN_STATS = {
  totalUsers: 153,
  creators: 52,
  editors: 100,
  verifiedEditors: 90,
  projects: 75,
  revenue: 20250,
  pendingReviews: 26,
  openDisputes: 18,
  userGrowth: 18.4,
  projectGrowth: 12.1,
};

export const MOCK_ADMIN_USERS: AdminUserRecord[] = [
  ...MOCK_EDITORS.slice(0, 8).map((e, i) => ({
    id: `editor-${e.id}`,
    name: e.name,
    email: `${e.name.split(" ")[0].toLowerCase()}@RentaEditor.app`,
    role: "editor" as const,
    status: (i < 6 ? "active" : "pending") as AdminUserRecord["status"],
    joinedAt: "2025-0" + ((i % 9) + 1) + "-15",
    avatar: e.avatar,
    projectsCount: e.completedProjects,
    verified: e.badge === "verified" || e.badge === "pro",
  })),
  {
    id: "creator-1",
    name: "Aanya Kapoor",
    email: "aanya@RentaEditor.app",
    role: "creator",
    status: "active",
    joinedAt: "2025-03-10",
    avatar: "AK",
    projectsCount: 12,
  },
  {
    id: "creator-2",
    name: "Rohan Verma",
    email: "rohan@RentaEditor.app",
    role: "creator",
    status: "active",
    joinedAt: "2025-04-22",
    avatar: "RV",
    projectsCount: 8,
  },
  {
    id: "creator-3",
    name: "Priya Nair",
    email: "priya@RentaEditor.app",
    role: "creator",
    status: "active",
    joinedAt: "2025-05-01",
    avatar: "PN",
    projectsCount: 15,
  },
];

export const MOCK_VERIFICATIONS: VerificationRequest[] = MOCK_EDITORS.slice(
  0,
  12
).map((e, i) => ({
  id: `ver-${e.id}`,
  editorId: e.id,
  editorName: e.name,
  email: `${e.name.split(" ")[0].toLowerCase()}@RentaEditor.app`,
  niche: e.niche,
  submittedAt: new Date(Date.now() - i * 86400000).toISOString(),
  status: i < 3 ? "pending_review" : i < 8 ? "approved" : "in_progress",
}));

export const MOCK_ADMIN_PROJECTS: Project[] = [
  {
    id: "ap-1",
    title: "Podcast Reel Pack",
    description: "15 clips from podcast",
    budget: 4000,
    deadline: "2026-06-12",
    editingStyle: "Subtitles",
    platform: "Reels",
    niche: "Podcast",
    creatorName: "Aanya Kapoor",
    status: "active",
    assignedEditorId: "1",
  },
  {
    id: "ap-2",
    title: "Gaming Shorts Batch",
    description: "10 gaming highlights",
    budget: 2500,
    deadline: "2026-06-05",
    editingStyle: "Fast cuts",
    platform: "YouTube Shorts",
    niche: "Gaming",
    creatorName: "Rohan Verma",
    status: "delivered",
    assignedEditorId: "2",
  },
  {
    id: "ap-3",
    title: "Brand Launch Reel",
    description: "Product showcase",
    budget: 3500,
    deadline: "2026-06-15",
    editingStyle: "Premium",
    platform: "Instagram",
    niche: "Commercial",
    creatorName: "Priya Nair",
    status: "completed",
    assignedEditorId: "6",
  },
];

export const MOCK_DISPUTES: Dispute[] = [
  {
    id: "d-1",
    projectTitle: "Gaming Montage Series",
    creatorName: "Rohan Verma",
    editorName: "Arjun Mehta",
    reason: "Delivery quality below brief — missing captions",
    status: "open",
    createdAt: "2026-05-28",
    amount: 2200,
  },
  {
    id: "d-2",
    projectTitle: "Travel Vlog Edit",
    creatorName: "Dev Malhotra",
    editorName: "Ananya Iyer",
    reason: "Late delivery past agreed deadline",
    status: "open",
    createdAt: "2026-05-27",
    amount: 1800,
  },
  {
    id: "d-3",
    projectTitle: "Podcast Clips",
    creatorName: "Aanya Kapoor",
    editorName: "Yash Patel",
    reason: "Revision request ignored for 48h",
    status: "escalated",
    createdAt: "2026-05-25",
    amount: 4000,
  },
];

export const MOCK_MODERATION: ModerationItem[] = [
  {
    id: "mod-1",
    type: "portfolio",
    reportedUser: "Rohan Das",
    reason: "Copyright concern on sample video",
    status: "pending",
    createdAt: "2026-05-30",
  },
  {
    id: "mod-2",
    type: "message",
    reportedUser: "Kabir Singh",
    reason: "Spam links in chat",
    status: "pending",
    createdAt: "2026-05-29",
  },
  {
    id: "mod-3",
    type: "profile",
    reportedUser: "Unknown",
    reason: "Misleading portfolio claims",
    status: "pending",
    createdAt: "2026-05-28",
  },
];

export const FEATURED_EDITOR_IDS_KEY = "featured";
