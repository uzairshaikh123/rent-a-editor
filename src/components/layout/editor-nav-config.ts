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
  { href: "/editor/dashboard", label: "Dashboard", icon: LayoutDashboard, lockedUntilVerified: false },
  { href: "/editor/projects", label: "Projects", icon: Briefcase, lockedUntilVerified: true },
  { href: "/editor/portfolio", label: "Portfolio", icon: FolderOpen, lockedUntilVerified: false },
  { href: "/editor/deliveries", label: "Deliveries", icon: Package, lockedUntilVerified: true },
  { href: "/editor/payouts", label: "Earnings", icon: IndianRupee, lockedUntilVerified: true },
  { href: "/editor/chat", label: "Messages", icon: MessageCircle, lockedUntilVerified: true },
  { href: "/verification", label: "Verification", icon: ShieldCheck, lockedUntilVerified: false },
] as const;
