"use client";

import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { usePathname } from "next/navigation";

const TITLES: Record<string, string> = {
  "/editor/dashboard": "Dashboard",
  "/editor/projects": "Projects",
  "/editor/portfolio": "Portfolio",
  "/editor/deliveries": "Deliveries",
  "/editor/payouts": "Earnings",
  "/editor/chat": "Messages",
  "/editor/notifications": "Notifications",
  "/editor/profile": "Profile",
};

interface EditorTopbarProps {
  onMenuOpen: () => void;
}

export function EditorTopbar({ onMenuOpen }: EditorTopbarProps) {
  const pathname = usePathname();
  const title =
    Object.entries(TITLES).find(([path]) => pathname.startsWith(path))?.[1] ??
    "Editor Studio";
  return (
    <DashboardTopbar
      eyebrow="Editor Studio"
      title={title}
      onMenuOpen={onMenuOpen}
    />
  );
}
