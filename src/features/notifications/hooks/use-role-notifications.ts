"use client";

import { notificationsApi } from "@/features/notifications/api/notifications.api";
import { useAuth } from "@/providers/auth-provider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const notificationQueryKeys = {
  all: ["notifications"] as const,
  list: (role?: string) => [...notificationQueryKeys.all, role] as const,
};

export function useNotificationsQuery() {
  const { user } = useAuth();
  return useQuery({
    queryKey: notificationQueryKeys.list(user?.role),
    queryFn: async () => {
      const data = await notificationsApi.list();
      return data.notifications;
    },
    enabled: !!user,
  });
}

export function useRoleNotifications() {
  const { user } = useAuth();
  const role = user?.role;
  const queryClient = useQueryClient();
  const { data: notifications = [], isLoading } = useNotificationsQuery();

  const markReadMutation = useMutation({
    mutationFn: (id: string) => notificationsApi.markRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationQueryKeys.all });
    },
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => notificationsApi.markAllRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationQueryKeys.all });
    },
  });

  const allHref =
    role === "creator"
      ? "/creator/notifications"
      : role === "editor"
        ? "/editor/notifications"
        : null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
    notifications,
    unreadCount,
    isLoading,
    markRead: (id: string) => markReadMutation.mutate(id),
    markAllRead: () => markAllReadMutation.mutate(),
    allHref,
    role,
  };
}
