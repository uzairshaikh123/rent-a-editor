import { apiFetch } from "@/lib/api/client";
import type { Notification } from "@/types";

export const notificationsApi = {
  list: (unreadOnly = false) =>
    apiFetch<{ notifications: Notification[] }>(
      `/notifications${unreadOnly ? "?unread=true" : ""}`
    ),

  markRead: (id: string) =>
    apiFetch<{ success: boolean }>(`/notifications/${id}/read`, {
      method: "PATCH",
      body: JSON.stringify({}),
    }),

  markAllRead: () =>
    apiFetch<{ success: boolean }>("/notifications/read-all", {
      method: "PATCH",
      body: JSON.stringify({}),
    }),
};
