import {
  MOCK_CREATOR_CHATS,
  MOCK_CREATOR_FAVORITES,
  MOCK_CREATOR_NOTIFICATIONS,
  MOCK_CREATOR_PROJECTS,
} from "@/lib/mock/creator-data";
import type { Conversation, Notification, Project } from "@/types";
import { getItem, setItem } from "./client";
import { getProjects, saveProjects } from "./editor";
import { STORAGE_KEYS } from "./keys";

export function getCreatorProjects(): Project[] {
  return getItem(STORAGE_KEYS.CREATOR_PROJECTS, MOCK_CREATOR_PROJECTS);
}

export function saveCreatorProjects(projects: Project[]): void {
  setItem(STORAGE_KEYS.CREATOR_PROJECTS, projects);
}

export function addCreatorProject(project: Project): Project[] {
  const projects = [project, ...getCreatorProjects()];
  saveCreatorProjects(projects);
  const marketplaceProject: Project = { ...project, status: "available" };
  saveProjects([
    marketplaceProject,
    ...getProjects().filter((p) => p.id !== project.id),
  ]);
  return projects;
}

export function updateCreatorProject(
  id: string,
  updates: Partial<Project>
): Project[] {
  const projects = getCreatorProjects().map((p) =>
    p.id === id ? { ...p, ...updates } : p
  );
  saveCreatorProjects(projects);
  const marketplace = getProjects().map((p) =>
    p.id === id ? { ...p, ...updates } : p
  );
  saveProjects(marketplace);
  return projects;
}

export function getFavoriteEditorIds(): string[] {
  return getItem(STORAGE_KEYS.CREATOR_FAVORITES, MOCK_CREATOR_FAVORITES);
}

export function saveFavoriteEditorIds(ids: string[]): void {
  setItem(STORAGE_KEYS.CREATOR_FAVORITES, ids);
}

export function toggleFavoriteEditor(editorId: string): string[] {
  const ids = getFavoriteEditorIds();
  const next = ids.includes(editorId)
    ? ids.filter((id) => id !== editorId)
    : [...ids, editorId];
  saveFavoriteEditorIds(next);
  return next;
}

export function getCreatorNotifications(): Notification[] {
  return getItem(STORAGE_KEYS.CREATOR_NOTIFICATIONS, MOCK_CREATOR_NOTIFICATIONS);
}

export function saveCreatorNotifications(notifications: Notification[]): void {
  setItem(STORAGE_KEYS.CREATOR_NOTIFICATIONS, notifications);
}

export function markCreatorNotificationRead(id: string): void {
  const updated = getCreatorNotifications().map((n) =>
    n.id === id ? { ...n, read: true } : n
  );
  saveCreatorNotifications(updated);
}

export function markAllCreatorNotificationsRead(): void {
  saveCreatorNotifications(
    getCreatorNotifications().map((n) => ({ ...n, read: true }))
  );
}

export function getCreatorConversations(): Conversation[] {
  return getItem(STORAGE_KEYS.CREATOR_CHATS, MOCK_CREATOR_CHATS);
}

export function saveCreatorConversations(chats: Conversation[]): void {
  setItem(STORAGE_KEYS.CREATOR_CHATS, chats);
}

export function getCreatorStats() {
  const projects = getCreatorProjects();
  const active = projects.filter(
    (p) => p.status === "active" || p.status === "pending" || p.status === "delivered"
  );
  const completed = projects.filter((p) => p.status === "completed");
  const totalSpent = completed.reduce((sum, p) => sum + p.budget, 0) +
    active.filter((p) => p.status === "active").reduce((sum, p) => sum + p.budget * 0.5, 0);

  return {
    activeCount: active.length,
    completedCount: completed.length,
    totalSpent: Math.round(totalSpent || 8400),
    favoritesCount: getFavoriteEditorIds().length,
  };
}
