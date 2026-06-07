import { MOCK_CONVERSATIONS } from "@/lib/mock/chats";
import {
  MOCK_CREATOR_CHATS,
  MOCK_CREATOR_FAVORITES,
  MOCK_CREATOR_NOTIFICATIONS,
  MOCK_CREATOR_PROJECTS,
} from "@/lib/mock/creator-data";
import { MOCK_NOTIFICATIONS } from "@/lib/mock/notifications";
import { MOCK_PROJECTS } from "@/lib/mock/projects";
import { getItem, setItem } from "./client";
import { STORAGE_KEYS } from "./keys";

/** Seed localStorage with mock data on first editor session */
export function initializeEditorData(): void {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    setItem(STORAGE_KEYS.PROJECTS, MOCK_PROJECTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CHATS)) {
    setItem(STORAGE_KEYS.CHATS, MOCK_CONVERSATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    setItem(STORAGE_KEYS.NOTIFICATIONS, MOCK_NOTIFICATIONS);
  }
}

export function initializeCreatorData(): void {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem(STORAGE_KEYS.CREATOR_PROJECTS)) {
    setItem(STORAGE_KEYS.CREATOR_PROJECTS, MOCK_CREATOR_PROJECTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CREATOR_FAVORITES)) {
    setItem(STORAGE_KEYS.CREATOR_FAVORITES, MOCK_CREATOR_FAVORITES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CREATOR_NOTIFICATIONS)) {
    setItem(STORAGE_KEYS.CREATOR_NOTIFICATIONS, MOCK_CREATOR_NOTIFICATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CREATOR_CHATS)) {
    setItem(STORAGE_KEYS.CREATOR_CHATS, MOCK_CREATOR_CHATS);
  }
}

export function isEditorDataInitialized(): boolean {
  return getItem(STORAGE_KEYS.PROJECTS, null) !== null;
}
