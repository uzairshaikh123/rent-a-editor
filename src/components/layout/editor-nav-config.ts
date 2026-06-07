import {
  Briefcase,
  FolderOpen,
  IndianRupee,
  LayoutDashboard,
  MessageCircle,
  Package,
  ShieldCheck,
} from "lucide-react";

export const EDITOR_NAV = [
  { href: "/editor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/editor/projects", label: "Projects", icon: Briefcase },
  { href: "/editor/portfolio", label: "Portfolio", icon: FolderOpen },
  { href: "/editor/deliveries", label: "Deliveries", icon: Package },
  { href: "/editor/payouts", label: "Earnings", icon: IndianRupee },
  { href: "/editor/chat", label: "Messages", icon: MessageCircle },
  { href: "/verification", label: "Verification", icon: ShieldCheck },
] as const;
