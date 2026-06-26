export type UserRole = "creator" | "editor" | "admin";

export type AdminUserStatus = "active" | "suspended" | "pending";

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: "creator" | "editor";
  status: AdminUserStatus;
  joinedAt: string;
  avatar: string;
  projectsCount?: number;
  verified?: boolean;
}

export interface VerificationRequest {
  id: string;
  editorId: string;
  editorName: string;
  email: string;
  niche: string;
  submittedAt: string;
  status: VerificationStatus;
}

export interface Dispute {
  id: string;
  projectTitle: string;
  creatorName: string;
  editorName: string;
  reason: string;
  status: "open" | "resolved" | "escalated";
  createdAt: string;
  amount: number;
}

export interface ModerationItem {
  id: string;
  type: "profile" | "message" | "portfolio";
  reportedUser: string;
  reason: string;
  status: "pending" | "approved" | "removed";
  createdAt: string;
}

export type BadgeType = "verified" | "beginner" | "pro";

export type VerificationStatus =
  | "not_started"
  | "in_progress"
  | "pending_review"
  | "approved"
  | "rejected";

export interface User {
  id: string;
  /** Public alphanumeric ID, e.g. CR7X2K9M4P */
  userId: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  photoUrl?: string;
  linkedinUrl?: string;
  xUrl?: string;
  instagramUrl?: string;
}

export interface BankAccount {
  id: string;
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  upiId?: string;
  isPrimary: boolean;
  connectedAt: string;
}

export interface EditorProfile {
  userId: string;
  bio: string;
  niches: string[];
  youtubeUrl?: string;
  instagramUrl?: string;
  portfolioItems: PortfolioItem[];
  badge: BadgeType;
  rating: number;
  totalEarnings: number;
  completedProjects: number;
  /** @deprecated Use bankAccounts — kept for legacy reads */
  bankAccount?: BankAccount;
  bankAccounts?: BankAccount[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  type: "video" | "link";
  url: string;
  thumbnail?: string;
}

export interface VerificationData {
  step: number;
  status: VerificationStatus;
  basicDetails?: {
    fullName: string;
    phone: string;
    city: string;
    experience: string;
  };
  niches?: string[];
  portfolioUploaded?: boolean;
  portfolioLinks?: { title: string; url: string }[];
  skillTestSubmitted?: boolean;
  submittedAt?: string;
}

export type ProjectStatus =
  | "available"
  | "pending"
  | "active"
  | "delivered"
  | "completed"
  | "rejected";

export interface Project {
  id: string;
  creatorId?: string;
  title: string;
  description: string;
  budget: number;
  /** Editor's proposed rate during negotiation */
  proposedBudget?: number;
  /** Final agreed rate after both parties sign */
  agreedBudget?: number;
  /** Label for negotiated amount — from API */
  pricingLabel?: string;
  deadline: string;
  editingStyle: string;
  platform: string;
  niche: string;
  creatorName: string;
  creatorAvatar?: string;
  status: ProjectStatus;
  assignedEditorId?: string;
  /** Number of finished clips/videos the editor must deliver */
  videoCount?: number;
  /** Included revision rounds after first delivery */
  revisionsAllowed?: number;
  aspectRatio?: string;
  clipDuration?: string;
  rawFootageDuration?: string;
  deliverables?: string[];
  referenceLinks?: string;
  footageLink?: string;
  musicPreference?: string;
  subtitleStyle?: string;
  brandGuidelines?: string;
  colorGrade?: string;
  hooksRequired?: boolean;
  ctaText?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  attachments?: string[];
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  online: boolean;
  projectId?: string;
  messages: ChatMessage[];
}

export interface Delivery {
  id: string;
  projectId: string;
  videoUrl: string;
  notes: string;
  status: "draft" | "delivered" | "approved" | "revision_requested";
  deliveredAt?: string;
}

export type BudgetProposalStatus =
  | "pending_creator"
  | "pending_editor"
  | "agreed"
  | "rejected";

export type EscrowStatus =
  | "none"
  | "awaiting_hold"
  | "held"
  | "released";

export type ContractStatus = "pending_signatures" | "signed";

export interface BudgetProposal {
  id: string;
  projectId: string;
  editorId: string;
  originalBudget: number;
  proposedBudget: number;
  message?: string;
  editorConfirmed: boolean;
  creatorConfirmed: boolean;
  lastOfferBy: "creator" | "editor";
  status: BudgetProposalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectContract {
  id: string;
  projectId: string;
  proposalId: string;
  creatorId: string;
  editorId: string;
  agreedBudget: number;
  originalBudget: number;
  workTitle: string;
  workDescription: string;
  creatorName: string;
  creatorEmail: string;
  editorName: string;
  editorEmail: string;
  creatorSignedAt: string | null;
  editorSignedAt: string | null;
  contractStatus: ContractStatus;
  escrowStatus: EscrowStatus;
  heldAmount: number;
  fundsHeldAt?: string;
  fundsReleasedAt?: string;
  createdAt: string;
}

export interface DealAction {
  id: "propose" | "accept" | "counter" | "editor_counter" | "reject" | "sign" | "block_funds";
  label: string;
  requiresAmount?: boolean;
  requiresMessage?: boolean;
  minAmount?: number;
  amount?: number;
}

export type DealPhase =
  | "hidden"
  | "propose"
  | "negotiate"
  | "negotiate_waiting"
  | "sign_contract"
  | "await_signature"
  | "block_funds"
  | "await_payment"
  | "escrow_held"
  | "escrow_released"
  | "rejected";

export interface DealViewState {
  phase: DealPhase;
  title: string;
  description?: string;
  postedBudget: number;
  currentOfferAmount?: number;
  currentOfferLabel?: string;
  proposalMessage?: string;
  guidelines?: string[];
  minBudget: number;
  defaultAmount?: number;
  amountLabel?: string;
  actions: DealAction[];
  infoMessage?: string;
  showBudgetCompare: boolean;
  confirmationStatus?: {
    editor: "confirmed" | "pending";
    creator: "confirmed" | "pending";
  };
}

export interface DealContext {
  postedBudget: number;
  projectStatus: string;
  minBudget: number;
}

export interface ProjectDeal {
  proposal: BudgetProposal | null;
  contract: ProjectContract | null;
  view: DealViewState;
  context: DealContext;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: "project" | "chat" | "verification" | "payment";
}
