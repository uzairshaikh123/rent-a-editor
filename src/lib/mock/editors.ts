import type { BadgeType, PortfolioItem } from "@/types";

export interface MarketplaceEditor {
  id: string;
  /** Real account email when the editor exists in the API store */
  userEmail?: string;
  name: string;
  rating: number;
  reviews: number;
  niche: string;
  price: number;
  badge: BadgeType;
  avatar: string;
  /** Gradient class names for mock cards; API listings omit this */
  thumbs?: string[];
  portfolioItems?: PortfolioItem[];
  bio: string;
  deliveryTime: string;
  completedProjects: number;
}

const DEFAULT_EDITOR_THUMBS = [
  "from-violet-900",
  "from-indigo-900",
  "from-purple-900",
] as const;

/** Placeholder gradients for API editors that don't ship mock `thumbs`. */
export function getEditorCardThumbs(editor: MarketplaceEditor): string[] {
  if (editor.thumbs?.length) {
    return editor.thumbs.slice(0, 3);
  }
  return [...DEFAULT_EDITOR_THUMBS];
}

export const MOCK_EDITORS: MarketplaceEditor[] = [
  { id: "1", userEmail: "aarav@rentaeditor.app", name: "Aarav Sharma", rating: 4.8, reviews: 124, niche: "Shorts", price: 500, badge: "verified", avatar: "AS", thumbs: ["from-violet-900", "from-indigo-900", "from-purple-900"], bio: "Reels & Shorts specialist. 2M+ views edited.", deliveryTime: "24h", completedProjects: 89 },
  { id: "2", userEmail: "kavya@rentaeditor.app", name: "Kavya Reddy", rating: 4.9, reviews: 98, niche: "Gaming", price: 750, badge: "pro", avatar: "KR", thumbs: ["from-fuchsia-900", "from-pink-900", "from-rose-900"], bio: "Esports & gaming montages with hype edits.", deliveryTime: "48h", completedProjects: 112 },
  { id: "3", name: "Yash Patel", rating: 4.6, reviews: 67, niche: "Podcast", price: 600, badge: "verified", avatar: "YP", thumbs: ["from-cyan-900", "from-teal-900", "from-blue-900"], bio: "Podcast clips that go viral on Reels.", deliveryTime: "36h", completedProjects: 54 },
  { id: "4", name: "Ananya Iyer", rating: 4.7, reviews: 156, niche: "Travel", price: 900, badge: "pro", avatar: "AI", thumbs: ["from-amber-900", "from-orange-900", "from-yellow-900"], bio: "Cinematic travel vlogs & drone edits.", deliveryTime: "72h", completedProjects: 78 },
  { id: "5", name: "Rohan Das", rating: 4.5, reviews: 43, niche: "Meme", price: 400, badge: "beginner", avatar: "RD", thumbs: ["from-lime-900", "from-green-900", "from-emerald-900"], bio: "Meme comps & chaotic energy edits.", deliveryTime: "12h", completedProjects: 31 },
  { id: "6", name: "Priya Nair", rating: 4.9, reviews: 201, niche: "Commercial", price: 1200, badge: "verified", avatar: "PN", thumbs: ["from-slate-800", "from-zinc-800", "from-neutral-800"], bio: "Brand reels & product launch videos.", deliveryTime: "48h", completedProjects: 145 },
  { id: "7", name: "Kabir Singh", rating: 4.4, reviews: 38, niche: "Music", price: 550, badge: "beginner", avatar: "KS", thumbs: ["from-violet-950", "from-purple-950", "from-fuchsia-950"], bio: "Beat-synced music video snippets.", deliveryTime: "24h", completedProjects: 22 },
  { id: "8", name: "Meera Joshi", rating: 4.8, reviews: 89, niche: "Documentary", price: 1500, badge: "pro", avatar: "MJ", thumbs: ["from-stone-800", "from-stone-900", "from-zinc-900"], bio: "Long-form documentary pacing & color.", deliveryTime: "5 days", completedProjects: 41 },
  { id: "9", name: "Dev Malhotra", rating: 4.6, reviews: 72, niche: "Fitness", price: 650, badge: "verified", avatar: "DM", thumbs: ["from-red-900", "from-orange-900", "from-amber-900"], bio: "Transformation & motivational shorts.", deliveryTime: "24h", completedProjects: 63 },
  { id: "10", name: "Sneha Kapoor", rating: 4.7, reviews: 115, niche: "Shorts", price: 550, badge: "verified", avatar: "SK", thumbs: ["from-indigo-900", "from-blue-900", "from-sky-900"], bio: "Hook-first Shorts for creators.", deliveryTime: "18h", completedProjects: 97 },
  { id: "11", name: "Arjun Mehta", rating: 4.5, reviews: 56, niche: "Gaming", price: 700, badge: "beginner", avatar: "AM", thumbs: ["from-purple-900", "from-violet-900", "from-indigo-900"], bio: "Valorant & BGMI highlight reels.", deliveryTime: "36h", completedProjects: 44 },
  { id: "12", name: "Isha Verma", rating: 4.9, reviews: 178, niche: "Podcast", price: 800, badge: "pro", avatar: "IV", thumbs: ["from-teal-900", "from-cyan-900", "from-sky-900"], bio: "Top 1% podcast clip editor.", deliveryTime: "48h", completedProjects: 132 },
];

export const EDITOR_CATEGORIES = [
  { name: "Shorts Editors", icon: "⚡", count: 320 },
  { name: "Gaming Editors", icon: "🎮", count: 280 },
  { name: "Podcast Editors", icon: "🎙️", count: 190 },
  { name: "Documentary Editors", icon: "🎬", count: 85 },
  { name: "Meme Editors", icon: "😂", count: 210 },
  { name: "Travel Editors", icon: "✈️", count: 120 },
] as const;
