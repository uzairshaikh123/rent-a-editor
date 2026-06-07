import {
  FolderOpen,
  LayoutDashboard,
  MessageCircle,
  PlusCircle,
  ShieldCheck,
  UserCircle,
} from "lucide-react";
import type { UserRole } from "@/types";

export type ProfileMenuItem = {
  href: string;
  label: string;
  icon: typeof UserCircle;
  highlight?: boolean;
};

const CREATOR_ITEMS: ProfileMenuItem[] = [
  { href: "/creator/profile", label: "Profile settings", icon: UserCircle },
  { href: "/creator/post", label: "Post project", icon: PlusCircle },
  { href: "/creator/chat", label: "Messages", icon: MessageCircle },
];

const EDITOR_ITEMS: ProfileMenuItem[] = [
  { href: "/editor/profile", label: "Profile settings", icon: UserCircle },
  { href: "/editor/portfolio", label: "Portfolio", icon: FolderOpen },
  { href: "/verification", label: "Verification", icon: ShieldCheck },
  { href: "/editor/chat", label: "Messages", icon: MessageCircle },
];

const ADMIN_ITEMS: ProfileMenuItem[] = [
  { href: "/admin/profile", label: "Profile settings", icon: UserCircle },
  { href: "/admin/overview", label: "Admin overview", icon: LayoutDashboard },
];

export function getProfileMenuItems(role: UserRole): ProfileMenuItem[] {
  switch (role) {
    case "creator":
      return CREATOR_ITEMS;
    case "editor":
      return EDITOR_ITEMS;
    case "admin":
      return ADMIN_ITEMS;
    default:
      return [];
  }
}

export const ROLE_LABELS: Record<UserRole, string> = {
  creator: "Creator",
  editor: "Editor",
  admin: "Admin",
};
