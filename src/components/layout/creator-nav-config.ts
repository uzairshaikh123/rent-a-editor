import {
  ClipboardList,
  Heart,
  LayoutDashboard,
  MessageCircle,
  PlusCircle,
  Search,
  Star,
} from "lucide-react";

export const CREATOR_NAV = [
  { href: "/creator/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/creator/projects", label: "My Projects", icon: ClipboardList },
  { href: "/creator/post", label: "Post Project", icon: PlusCircle },
  { href: "/creator/editors", label: "Browse Editors", icon: Search },
  { href: "/creator/favorites", label: "Favorites", icon: Heart },
  { href: "/creator/reviews", label: "Reviews", icon: Star },
  { href: "/creator/chat", label: "Messages", icon: MessageCircle },
] as const;
