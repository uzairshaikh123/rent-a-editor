"use client";

import {
  getProfileMenuItems,
  ROLE_LABELS,
} from "@/components/layout/user-profile-menu-config";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/providers/auth-provider";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./user-profile-menu.module.scss";

function UserAvatar({
  name,
  avatar,
  photoUrl,
  size = "md",
}: {
  name?: string;
  avatar?: string;
  photoUrl?: string;
  size?: "sm" | "md";
}) {
  const initials =
    avatar ??
    name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ??
    "?";

  return (
    <div
      className={cn(
        styles.avatar,
        size === "sm" ? styles.avatarSm : styles.avatarMd
      )}
    >
      {photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoUrl} alt="" className={styles.avatarImage} />
      ) : (
        initials
      )}
    </div>
  );
}

export function UserProfileMenu() {
  const { user, signOut, loading } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  if (loading || !user) {
    return (
      <div className={styles.loadingSkeleton} aria-hidden />
    );
  }

  const menuItems = getProfileMenuItems(user.role);

  const handleSignOut = async () => {
    setOpen(false);
    setSigningOut(true);
    try {
      await signOut();
      router.replace("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(styles.trigger, open && styles.triggerOpen)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
      >
        <UserAvatar name={user.name} avatar={user.avatar} photoUrl={user.photoUrl} />
        <ChevronDown
          size={14}
          className={cn(styles.chevron, open && styles.chevronOpen)}
        />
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
            <div className={styles.dropdownHeader}>
              <div className={styles.dropdownHeaderInner}>
                <UserAvatar
                  name={user.name}
                  avatar={user.avatar}
                  photoUrl={user.photoUrl}
                  size="sm"
                />
                <div className={styles.userInfo}>
                  <p className={styles.userName}>{user.name}</p>
                  <p className={styles.userId}>
                    {user.userId ?? user.email}
                  </p>
                </div>
              </div>
              <span className={styles.roleBadge}>
                {ROLE_LABELS[user.role]}
              </span>
            </div>

            <div className={styles.menuItems}>
              {menuItems.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={styles.menuItem}
                >
                  <Icon size={16} className={styles.menuItemIcon} />
                  {label}
                </Link>
              ))}
            </div>

            <div className={styles.signOutSection}>
              <button
                type="button"
                role="menuitem"
                onClick={() => void handleSignOut()}
                disabled={signingOut}
                className={styles.signOutButton}
              >
                <LogOut size={16} />
                {signingOut ? "Signing out…" : "Sign out"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
