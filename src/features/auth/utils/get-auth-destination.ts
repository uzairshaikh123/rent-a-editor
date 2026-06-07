import type { AuthUser } from "@/features/auth/types/auth.types";
import { getRoleDashboard } from "@/features/auth/utils/get-role-dashboard";

export function getAuthDestination(user: AuthUser, redirect: string | null): string {
  const roleDashboard = getRoleDashboard(user.role);

  if (!redirect) return roleDashboard;

  const isCreatorRoute = redirect.startsWith("/creator");
  const isEditorRoute = redirect.startsWith("/editor");

  if (user.role === "creator" && isCreatorRoute) return redirect;
  if (user.role === "editor" && isEditorRoute) return redirect;

  return roleDashboard;
}
