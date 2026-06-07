"use client";

import { formatNotificationTime } from "@/features/notifications/utils/format-notification-time";
import { useRoleNotifications } from "@/features/notifications/hooks/use-role-notifications";
import {
  getNotificationIcon,
  getNotificationLink,
} from "@/features/notifications/utils/notification-meta";
import { cn } from "@/lib/utils/cn";
import type { Notification } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./notification-menu.module.scss";

const PREVIEW_LIMIT = 5;

function NotificationPreviewItem({
  notification,
  onRead,
  href,
}: {
  notification: Notification;
  onRead: (id: string) => void;
  href: string | null;
}) {
  const router = useRouter();
  const Icon = getNotificationIcon(notification.type);

  const handleClick = () => {
    onRead(notification.id);
    if (href) router.push(href);
  };

  const content = (
    <>
      <span
        className={cn(
          styles.itemIcon,
          !notification.read && styles.itemIconUnread
        )}
      >
        <Icon size={15} strokeWidth={1.75} />
      </span>
      <span className={styles.itemBody}>
        <span className={styles.itemTitleRow}>
          <span className={styles.itemTitle}>{notification.title}</span>
          {!notification.read && <span className={styles.unreadDot} />}
        </span>
        <span className={styles.itemMessage}>{notification.message}</span>
        <span className={styles.itemTime}>
          {formatNotificationTime(notification.createdAt)}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <button type="button" onClick={handleClick} className={styles.item}>
        {content}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onRead(notification.id)}
      className={styles.item}
    >
      {content}
    </button>
  );
}

export function NotificationMenu() {
  const { notifications, unreadCount, markRead, markAllRead, allHref, role } =
    useRoleNotifications();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preview = [...notifications]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, PREVIEW_LIMIT);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (!allHref || !role) return null;

  return (
    <div ref={containerRef} className={styles.container}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(styles.trigger, open && styles.triggerOpen)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className={styles.badge}>
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            role="menu"
            className={styles.dropdown}
          >
            <div className={styles.header}>
              <div>
                <p className={styles.headerTitle}>Notifications</p>
                <p className={styles.headerSub}>
                  {unreadCount > 0
                    ? `${unreadCount} unread`
                    : "You're all caught up"}
                </p>
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() => markAllRead()}
                  className={styles.markAllBtn}
                >
                  <CheckCheck size={14} />
                  Mark all read
                </button>
              )}
            </div>

            <div className={styles.list}>
              {preview.length === 0 ? (
                <div className={styles.empty}>
                  <Bell size={20} className={styles.emptyIcon} />
                  <p className={styles.emptyTitle}>No notifications yet</p>
                  <p className={styles.emptyText}>
                    Updates about projects, messages, and payments will show up
                    here.
                  </p>
                </div>
              ) : (
                preview.map((notification) => (
                  <NotificationPreviewItem
                    key={notification.id}
                    notification={notification}
                    onRead={(id) => {
                      markRead(id);
                    }}
                    href={getNotificationLink(role, notification.type)}
                  />
                ))
              )}
            </div>

            <div className={styles.footer}>
              <Link
                href={allHref}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={styles.viewAllLink}
              >
                View all notifications
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
