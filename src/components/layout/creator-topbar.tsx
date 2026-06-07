"use client";

import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { usePathname } from "next/navigation";

const TITLES: Record<string, string> = {
  "/creator/dashboard": "Dashboard",
  "/creator/projects": "My Projects",
  "/creator/post": "Post Project",
  "/creator/editors": "Browse Editors",
  "/creator/favorites": "Favorites",
  "/creator/reviews": "Reviews",
  "/creator/chat": "Messages",
  "/creator/notifications": "Notifications",
  "/creator/profile": "Profile",
};

interface CreatorTopbarProps {
  onMenuOpen: () => void;
}

export function CreatorTopbar({ onMenuOpen }: CreatorTopbarProps) {
  const pathname = usePathname();
  const title =
    Object.entries(TITLES).find(([path]) => pathname.startsWith(path))?.[1] ??
    "Creator Studio";
  return (
    <DashboardTopbar
      eyebrow="Creator Studio"
      title={title}
      onMenuOpen={onMenuOpen}
      primaryAction={{ href: "/creator/post", label: "New project" }}
    />
  );
}
