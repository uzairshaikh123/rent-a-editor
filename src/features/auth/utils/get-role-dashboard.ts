import type { UserRole } from "@/types";

export function getRoleDashboard(role: UserRole): string {
  if (role === "admin") return "/admin/overview";
  if (role === "creator") return "/creator/dashboard";
  return "/editor/dashboard";
}
