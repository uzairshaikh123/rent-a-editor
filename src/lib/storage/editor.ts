import type {
  BankAccount,
  Conversation,
  Delivery,
  EditorProfile,
  Notification,
  Project,
  VerificationData,
} from "@/types";
import { MOCK_CONVERSATIONS } from "@/lib/mock/chats";
import { MOCK_NOTIFICATIONS } from "@/lib/mock/notifications";
import { MOCK_PROJECTS } from "@/lib/mock/projects";
import { getItem, setItem } from "./client";
import { STORAGE_KEYS } from "./keys";

const DEFAULT_PROFILE: EditorProfile = {
  userId: "editor-demo",
  bio: "Mobile-first editor specializing in Shorts, Reels & gaming highlights.",
  niches: ["Shorts", "Gaming", "Podcast"],
  youtubeUrl: "https://youtube.com/@aaravedits",
  instagramUrl: "https://instagram.com/aaravedits",
  portfolioItems: [
    {
      id: "p1",
      title: "Gaming montage",
      type: "video",
      url: "#",
      thumbnail: "from-violet-900 to-indigo-950",
    },
    {
      id: "p2",
      title: "Podcast reel pack",
      type: "link",
      url: "https://instagram.com/reel/demo",
      thumbnail: "from-fuchsia-900 to-purple-950",
    },
  ],
  badge: "beginner",
  rating: 4.6,
  totalEarnings: 28400,
  completedProjects: 47,
};

const DEFAULT_VERIFICATION: VerificationData = {
  step: 1,
  status: "not_started",
};

export function getEditorProfile(): EditorProfile {
  return getItem(STORAGE_KEYS.EDITOR_PROFILE, DEFAULT_PROFILE);
}

export function saveEditorProfile(profile: EditorProfile): void {
  setItem(STORAGE_KEYS.EDITOR_PROFILE, profile);
}

export function getVerification(): VerificationData {
  return getItem(STORAGE_KEYS.VERIFICATION, DEFAULT_VERIFICATION);
}

export function saveVerification(data: VerificationData): void {
  setItem(STORAGE_KEYS.VERIFICATION, data);
}

export function getProjects(): Project[] {
  return getItem(STORAGE_KEYS.PROJECTS, MOCK_PROJECTS);
}

export function saveProjects(projects: Project[]): void {
  setItem(STORAGE_KEYS.PROJECTS, projects);
}

export function updateProject(
  projectId: string,
  updates: Partial<Project>
): Project[] {
  const projects = getProjects().map((p) =>
    p.id === projectId ? { ...p, ...updates } : p
  );
  saveProjects(projects);
  return projects;
}

export function getConversations(): Conversation[] {
  return getItem(STORAGE_KEYS.CHATS, MOCK_CONVERSATIONS);
}

export function saveConversations(chats: Conversation[]): void {
  setItem(STORAGE_KEYS.CHATS, chats);
}

export function getDeliveries(): Delivery[] {
  return getItem(STORAGE_KEYS.DELIVERIES, []);
}

export function saveDeliveries(deliveries: Delivery[]): void {
  setItem(STORAGE_KEYS.DELIVERIES, deliveries);
}

export function getDeliveryByProjectId(projectId: string): Delivery | undefined {
  return getDeliveries()
    .filter((d) => d.projectId === projectId)
    .sort(
      (a, b) =>
        new Date(b.deliveredAt ?? 0).getTime() -
        new Date(a.deliveredAt ?? 0).getTime()
    )[0];
}

function normalizeBankAccounts(
  stored: BankAccount | BankAccount[] | null
): BankAccount[] {
  if (!stored) return [];
  if (Array.isArray(stored)) {
    return stored.map((account, index) => ({
      ...account,
      id: account.id ?? `bank-legacy-${index}`,
      isPrimary: account.isPrimary ?? index === 0,
    }));
  }
  return [
    {
      ...stored,
      id: stored.id ?? `bank-legacy-0`,
      isPrimary: stored.isPrimary ?? true,
    },
  ];
}

function syncBankAccountsToProfile(accounts: BankAccount[]): void {
  setItem(STORAGE_KEYS.EDITOR_PAYOUT, accounts);
  const primary = accounts.find((a) => a.isPrimary) ?? accounts[0];
  const profile = getEditorProfile();
  saveEditorProfile({
    ...profile,
    bankAccounts: accounts,
    bankAccount: primary,
  });
}

export function getBankAccounts(): BankAccount[] {
  const stored = getItem<BankAccount | BankAccount[] | null>(
    STORAGE_KEYS.EDITOR_PAYOUT,
    null
  );
  return normalizeBankAccounts(stored);
}

export function getPrimaryBankAccount(): BankAccount | null {
  const accounts = getBankAccounts();
  return accounts.find((a) => a.isPrimary) ?? accounts[0] ?? null;
}

/** @deprecated Use getPrimaryBankAccount */
export function getBankAccount(): BankAccount | null {
  return getPrimaryBankAccount();
}

export function addBankAccount(
  input: Omit<BankAccount, "id" | "isPrimary" | "connectedAt">
): BankAccount[] {
  const accounts = getBankAccounts();
  const isFirst = accounts.length === 0;
  const newAccount: BankAccount = {
    ...input,
    id: `bank-${Date.now()}`,
    isPrimary: isFirst,
    connectedAt: new Date().toISOString(),
  };
  const updated = [...accounts, newAccount];
  syncBankAccountsToProfile(updated);
  return updated;
}

export function updateBankAccount(
  id: string,
  updates: {
    accountHolder: string;
    bankName: string;
    ifsc: string;
    upiId?: string;
  }
): BankAccount[] {
  const updated = getBankAccounts().map((account) =>
    account.id === id
      ? {
          ...account,
          accountHolder: updates.accountHolder.trim(),
          bankName: updates.bankName.trim(),
          ifsc: updates.ifsc.trim().toUpperCase(),
          upiId: updates.upiId?.trim() || undefined,
        }
      : account
  );
  syncBankAccountsToProfile(updated);
  return updated;
}

export function setPrimaryBankAccount(id: string): BankAccount[] {
  const updated = getBankAccounts().map((account) => ({
    ...account,
    isPrimary: account.id === id,
  }));
  syncBankAccountsToProfile(updated);
  return updated;
}

export function removeBankAccount(id: string): BankAccount[] {
  const remaining = getBankAccounts().filter((account) => account.id !== id);
  if (remaining.length > 0 && !remaining.some((a) => a.isPrimary)) {
    remaining[0] = { ...remaining[0], isPrimary: true };
  }
  syncBankAccountsToProfile(remaining);
  return remaining;
}

/** @deprecated Use removeBankAccount */
export function clearBankAccount(): void {
  syncBankAccountsToProfile([]);
}

export function getNotifications(): Notification[] {
  return getItem(STORAGE_KEYS.NOTIFICATIONS, MOCK_NOTIFICATIONS);
}

export function saveNotifications(notifications: Notification[]): void {
  setItem(STORAGE_KEYS.NOTIFICATIONS, notifications);
}

export function markNotificationRead(id: string): void {
  const updated = getNotifications().map((n) =>
    n.id === id ? { ...n, read: true } : n
  );
  saveNotifications(updated);
}

export function markAllNotificationsRead(): void {
  saveNotifications(getNotifications().map((n) => ({ ...n, read: true })));
}
