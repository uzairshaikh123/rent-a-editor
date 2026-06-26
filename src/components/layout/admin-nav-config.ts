import {
  AlertTriangle,
  Clapperboard,
  Flag,
  FolderKanban,
  LayoutDashboard,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

export const ADMIN_NAV = [
  { href: "/admin/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/verifications", label: "Verifications", icon: ShieldCheck },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/disputes", label: "Disputes", icon: AlertTriangle },
  { href: "/admin/creators", label: "Creators", icon: Users },
  { href: "/admin/editors", label: "Editors", icon: Clapperboard },
  { href: "/admin/featured", label: "Featured", icon: Star },
  { href: "/admin/moderation", label: "Moderation", icon: Flag },
] as const;
