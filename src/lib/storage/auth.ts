import type { User, UserRole } from "@/types";
import { getItem, removeItem, setItem } from "./client";
import { STORAGE_KEYS } from "./keys";

const DEMO_EDITOR: User = {
  id: "editor-demo",
  userId: "EDMOCK0001",
  username: "aarav",
  name: "Aarav Sharma",
  email: "aarav@rentaeditor.app",
  role: "editor",
};

const DEMO_CREATOR: User = {
  id: "creator-demo",
  userId: "CRMOCK0001",
  username: "aanya",
  name: "Aanya Kapoor",
  email: "aanya@rentaeditor.app",
  role: "creator",
};

export const DEMO_ADMIN: User = {
  id: "admin-demo",
  userId: "ADMOCK0001",
  username: "admin",
  name: "Admin",
  email: "admin@yopmail.com",
  role: "admin",
  avatar: "AD",
};

export const ADMIN_EMAILS = ["admin@yopmail.com", "admin@rentaeditor.app"];

export function isAdminEmail(email: string) {
  return ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

export function getCurrentUser(): User | null {
  return getItem<User | null>(STORAGE_KEYS.USER, null);
}

export function signIn(email: string, role: UserRole): User {
  if (isAdminEmail(email) || role === "admin") {
    const user = { ...DEMO_ADMIN, email: email || DEMO_ADMIN.email };
    setItem(STORAGE_KEYS.USER, user);
    return user;
  }
  const user: User =
    role === "editor"
      ? { ...DEMO_EDITOR, email: email || DEMO_EDITOR.email }
      : { ...DEMO_CREATOR, name: email.split("@")[0] || DEMO_CREATOR.name, email };
  setItem(STORAGE_KEYS.USER, user);
  return user;
}

export function signInAdmin(email: string): User {
  const user = { ...DEMO_ADMIN, email };
  setItem(STORAGE_KEYS.USER, user);
  return user;
}

export function signUp(name: string, email: string, role: UserRole): User {
  if (isAdminEmail(email)) return signInAdmin(email);
  const user: User =
    role === "editor"
      ? { ...DEMO_EDITOR, name: name || DEMO_EDITOR.name, email }
      : {
          ...DEMO_CREATOR,
          name: name || email.split("@")[0] || DEMO_CREATOR.name,
          email,
        };
  setItem(STORAGE_KEYS.USER, user);
  return user;
}

export function signOut(): void {
  removeItem(STORAGE_KEYS.USER);
}
