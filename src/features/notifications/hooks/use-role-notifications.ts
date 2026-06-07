"use client";

import {
  getCreatorNotifications,
  markAllCreatorNotificationsRead,
  markCreatorNotificationRead,
  saveCreatorNotifications,
} from "@/lib/storage/creator";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  saveNotifications,
} from "@/lib/storage/editor";
import { useAuth } from "@/providers/auth-provider";
import type { Notification } from "@/types";
import { useCallback, useEffect, useState } from "react";

function loadNotifications(role: string | undefined): Notification[] {
  if (role === "creator") return getCreatorNotifications();
  if (role === "editor") return getNotifications();
  return [];
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("rentaeditor:notifications", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("rentaeditor:notifications", onStoreChange);
  };
}

export function emitNotificationsChange() {
  window.dispatchEvent(new Event("rentaeditor:notifications"));
}

export function useRoleNotifications() {
  const { user } = useAuth();
  const role = user?.role;

  const [notifications, setNotifications] = useState<Notification[]>(() =>
    loadNotifications(role)
  );

  useEffect(() => {
    setNotifications(loadNotifications(role));
    return subscribe(() => setNotifications(loadNotifications(role)));
  }, [role]);

  const markRead = useCallback(
    (id: string) => {
      if (role === "creator") markCreatorNotificationRead(id);
      else if (role === "editor") markNotificationRead(id);
      emitNotificationsChange();
    },
    [role]
  );

  const markAllRead = useCallback(() => {
    if (role === "creator") markAllCreatorNotificationsRead();
    else if (role === "editor") markAllNotificationsRead();
    emitNotificationsChange();
  }, [role]);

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
    markRead,
    markAllRead,
    allHref,
    role,
  };
}

export function persistRoleNotifications(
  role: "creator" | "editor",
  items: Notification[]
) {
  if (role === "creator") saveCreatorNotifications(items);
  else saveNotifications(items);
  emitNotificationsChange();
}
