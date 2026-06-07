"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatNotificationTime } from "@/features/notifications/utils/format-notification-time";
import { useRoleNotifications } from "@/features/notifications/hooks/use-role-notifications";
import {
  getNotificationIcon,
  getNotificationLink,
} from "@/features/notifications/utils/notification-meta";
import { cn } from "@/lib/utils/cn";
import type { Notification } from "@/types";
import { Bell, CheckCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./notifications-panel.module.scss";

function NotificationRow({
  notification,
  role,
  onRead,
}: {
  notification: Notification;
  role: "creator" | "editor";
  onRead: (id: string) => void;
}) {
  const router = useRouter();
  const Icon = getNotificationIcon(notification.type);
  const href = getNotificationLink(role, notification.type);

  const handleOpen = () => {
    onRead(notification.id);
    if (href) router.push(href);
  };

  return (
    <Card
      className={cn(
        styles.card,
        !notification.read && styles.cardUnread
      )}
      hover
    >
      <div className={styles.cardInner}>
        <span
          className={cn(
            styles.iconWrap,
            !notification.read && styles.iconWrapUnread
          )}
        >
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <div className={styles.content}>
          <div className={styles.titleRow}>
            <h3 className={styles.title}>{notification.title}</h3>
            {!notification.read && <span className={styles.unreadPill}>New</span>}
          </div>
          <p className={styles.message}>{notification.message}</p>
          <p className={styles.time}>
            {formatNotificationTime(notification.createdAt)}
          </p>
        </div>
        <div className={styles.actions}>
          {!notification.read && (
            <button
              type="button"
              onClick={() => onRead(notification.id)}
              className={styles.markReadBtn}
            >
              Mark read
            </button>
          )}
          {href && (
            <Button variant="outline" size="sm" onClick={handleOpen}>
              Open
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export function NotificationsPanel() {
  const { notifications, unreadCount, markRead, markAllRead, role } =
    useRoleNotifications();

  const sorted = [...notifications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (!role || (role !== "creator" && role !== "editor")) {
    return null;
  }

  return (
    <div className={styles.page}>
      <PageHeader
        title="Notifications"
        description="Stay on top of project updates, messages, and payments."
        action={
          unreadCount > 0 ? (
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck size={16} />
              Mark all as read
            </Button>
          ) : undefined
        }
      />

      {sorted.length === 0 ? (
        <Card className={styles.emptyCard}>
          <Bell size={28} className={styles.emptyIcon} />
          <h2 className={styles.emptyTitle}>No notifications yet</h2>
          <p className={styles.emptyText}>
            When something happens on your account, you&apos;ll see it here.
          </p>
          <Link href={role === "creator" ? "/creator/dashboard" : "/editor/dashboard"}>
            <Button>Back to dashboard</Button>
          </Link>
        </Card>
      ) : (
        <div className={styles.list}>
          {sorted.map((notification) => (
            <NotificationRow
              key={notification.id}
              notification={notification}
              role={role}
              onRead={markRead}
            />
          ))}
        </div>
      )}
    </div>
  );
}
