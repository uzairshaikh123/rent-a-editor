import type { Notification } from "@/types";
import type { UserRole } from "@/types";
import {
  Briefcase,
  CreditCard,
  MessageCircle,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const TYPE_ICONS: Record<Notification["type"], LucideIcon> = {
  project: Briefcase,
  chat: MessageCircle,
  verification: ShieldCheck,
  payment: CreditCard,
};

export function getNotificationIcon(type: Notification["type"]): LucideIcon {
  return TYPE_ICONS[type];
}

export function getNotificationLink(
  role: UserRole,
  type: Notification["type"]
): string | null {
  if (role === "creator") {
    if (type === "chat") return "/creator/chat";
    if (type === "project") return "/creator/projects";
    return "/creator/dashboard";
  }

  if (role === "editor") {
    if (type === "chat") return "/editor/chat";
    if (type === "project") return "/editor/projects";
    if (type === "verification") return "/verification";
    return "/editor/dashboard";
  }

  return null;
}
