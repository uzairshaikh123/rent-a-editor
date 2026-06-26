import { apiFetch } from "@/lib/api/client";
import type { AdminUserStatus, BadgeType, VerificationStatus } from "@/types";

export interface AdminStats {
  totalUsers: number;
  creators: number;
  editors: number;
  verifiedEditors: number;
  pendingReviews: number;
  projects: number;
  activeProjects: number;
  completedProjects: number;
  revenue: number;
  openDisputes: number;
}

export interface AdminVerificationBasicDetails {
  fullName: string;
  phone: string;
  city: string;
  experience: string;
}

export interface AdminPortfolioLink {
  id: string;
  title: string;
  url: string;
  type: string;
}

export interface AdminVerification {
  id: string;
  editorId: string;
  editorPublicId: string;
  editorName: string;
  email: string;
  avatar?: string;
  status: VerificationStatus;
  niches: string[];
  submittedAt?: string;
  reviewedAt?: string;
  badge: BadgeType;
  basicDetails?: AdminVerificationBasicDetails;
  portfolioLinks: AdminPortfolioLink[];
  skillTestLink?: string;
  portfolioUploaded: boolean;
  skillTestSubmitted: boolean;
  bio: string;
  rating: number;
  completedProjects: number;
}

export interface AdminUserRow {
  id: string;
  publicId: string;
  name: string;
  email: string;
  role: "creator" | "editor";
  status: AdminUserStatus;
  joinedAt: string;
  avatar: string;
  projectsCount?: number;
  verified?: boolean;
}

export interface PaginatedAdminUsers {
  items: AdminUserRow[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AdminDispute {
  id: string;
  projectId: string;
  projectTitle: string;
  creatorId: string;
  creatorName: string;
  editorId?: string;
  editorName?: string;
  raisedById: string;
  raisedByName: string;
  reason: string;
  details?: string;
  status: "open" | "escalated" | "resolved";
  amount: number;
  createdAt: string;
  resolvedAt?: string;
}

export interface AdminProjectRow {
  id: string;
  title: string;
  creatorName: string;
  editorName?: string;
  budget: number;
  status: string;
  deadline: string;
  createdAt: string;
}

export type AdminUsersSort = "name" | "email" | "createdAt" | "projectsCount";

function buildUsersQuery(params: {
  role: "creator" | "editor";
  page: number;
  limit: number;
  sort: AdminUsersSort;
  order: "asc" | "desc";
  search?: string;
  status?: "active" | "suspended" | "all";
}) {
  const q = new URLSearchParams({
    role: params.role,
    page: String(params.page),
    limit: String(params.limit),
    sort: params.sort,
    order: params.order,
  });
  if (params.search?.trim()) q.set("search", params.search.trim());
  if (params.status && params.status !== "all") q.set("status", params.status);
  return q.toString();
}

export const adminApi = {
  getStats: () => apiFetch<AdminStats>("/admin/stats"),

  listUsers: (params: {
    role: "creator" | "editor";
    page: number;
    limit: number;
    sort: AdminUsersSort;
    order: "asc" | "desc";
    search?: string;
    status?: "active" | "suspended" | "all";
  }) => apiFetch<PaginatedAdminUsers>(`/admin/users?${buildUsersQuery(params)}`),

  updateUserStatus: (id: string, status: "active" | "suspended") =>
    apiFetch<AdminUserRow>(`/admin/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  listDisputes: (status?: "all" | "open" | "escalated" | "resolved") =>
    apiFetch<AdminDispute[]>(
      status && status !== "all"
        ? `/admin/disputes?status=${status}`
        : "/admin/disputes"
    ),

  updateDispute: (id: string, status: "open" | "escalated" | "resolved") =>
    apiFetch<AdminDispute>(`/admin/disputes/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  listProjects: () => apiFetch<AdminProjectRow[]>("/admin/projects"),

  listModeration: () =>
    apiFetch<
      {
        id: string;
        type: string;
        reportedUser: string;
        reason: string;
        status: string;
        createdAt: string;
      }[]
    >("/admin/moderation"),

  listVerifications: (status?: "all" | VerificationStatus) =>
    apiFetch<AdminVerification[]>(
      status && status !== "all"
        ? `/admin/verifications?status=${status}`
        : "/admin/verifications"
    ),

  getVerification: (id: string) =>
    apiFetch<AdminVerification>(`/admin/verifications/${id}`),

  reviewVerification: (id: string, decision: "approved" | "rejected") =>
    apiFetch<AdminVerification>(`/admin/verifications/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ decision }),
    }),
};
