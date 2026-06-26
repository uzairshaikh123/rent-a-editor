import { getEditorCardThumbs, MOCK_EDITORS, type MarketplaceEditor } from "./editors";

export interface EditorReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  projectType: string;
}

export interface PortfolioSample {
  id: string;
  title: string;
  platform: string;
  views?: string;
  gradient: string;
}

export interface PricingPackage {
  name: string;
  price: number;
  description: string;
  delivery: string;
  revisions: number;
  popular?: boolean;
}

export interface EditorProfileDetail extends MarketplaceEditor {
  tagline: string;
  location: string;
  languages: string[];
  niches: string[];
  responseTime: string;
  online: boolean;
  joinedDate: string;
  social: {
    youtube?: string;
    instagram?: string;
    twitter?: string;
  };
  skills: string[];
  packages: PricingPackage[];
  samples: PortfolioSample[];
  reviewsList: EditorReview[];
  ratingBreakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

const REVIEW_TEMPLATES: Omit<EditorReview, "id">[] = [
  {
    author: "Aanya Kapoor",
    role: "Podcast Creator",
    rating: 5,
    date: "2026-05-20",
    text: "Insanely fast turnaround and nailed the hook on every reel. Will hire again for sure.",
    projectType: "Podcast Reels",
  },
  {
    author: "Rohan Verma",
    role: "Gaming YouTuber",
    rating: 5,
    date: "2026-05-12",
    text: "Perfect pacing for Shorts. Understood the vibe without much direction.",
    projectType: "Gaming Highlights",
  },
  {
    author: "Priya Nair",
    role: "Brand Creator",
    rating: 4,
    date: "2026-04-28",
    text: "Great quality edits. One revision round and we were done. Professional comms throughout.",
    projectType: "Product Reel",
  },
];

function buildProfile(base: MarketplaceEditor, overrides: Partial<EditorProfileDetail>): EditorProfileDetail {
  const rating = base.rating;
  const breakdown: EditorProfileDetail["ratingBreakdown"] = {
    5: Math.round(base.reviews * 0.72),
    4: Math.round(base.reviews * 0.18),
    3: Math.round(base.reviews * 0.06),
    2: Math.round(base.reviews * 0.03),
    1: Math.max(0, base.reviews - Math.round(base.reviews * 0.99)),
  };

  return {
    ...base,
    tagline: `${base.niche} editor · Mobile-first · Verified quality`,
    location: "Mumbai, India",
    languages: ["English", "Hindi"],
    niches: [base.niche, "Reels", "Shorts"],
    responseTime: "< 2 hours",
    online: base.id !== "8",
    joinedDate: "2024",
    social: {
      youtube: `https://youtube.com/@${base.name.split(" ")[0].toLowerCase()}edits`,
      instagram: `https://instagram.com/${base.name.split(" ")[0].toLowerCase()}edits`,
      twitter: `https://twitter.com/${base.name.split(" ")[0].toLowerCase()}_edits`,
    },
    skills: ["CapCut", "VN", "After Effects", "Color grade", "Captions", "Sound design"],
    packages: [
      {
        name: "Single Reel",
        price: base.price,
        description: "One vertical video up to 60s",
        delivery: base.deliveryTime,
        revisions: 1,
      },
      {
        name: "Reel Pack (5)",
        price: Math.round(base.price * 4.2),
        description: "Five reels, consistent style",
        delivery: "3–5 days",
        revisions: 2,
        popular: true,
      },
      {
        name: "Monthly Retainer",
        price: Math.round(base.price * 18),
        description: "20 shorts/month, priority support",
        delivery: "Ongoing",
        revisions: 3,
      },
    ],
    samples: getEditorCardThumbs(base).map((gradient, i) => ({
      id: `s-${base.id}-${i}`,
      title: [`${base.niche} highlight`, "Client reel", "Viral cut"][i] ?? "Sample edit",
      platform: ["Instagram", "YouTube Shorts", "TikTok"][i] ?? "Reels",
      views: ["120K", "85K", "240K"][i],
      gradient,
    })),
    reviewsList: REVIEW_TEMPLATES.map((r, i) => ({
      ...r,
      id: `rev-${base.id}-${i}`,
      rating: i === 0 ? 5 : i === 1 ? 5 : Math.min(5, Math.round(rating)),
    })),
    ratingBreakdown: breakdown,
    ...overrides,
  };
}

const PROFILE_OVERRIDES: Record<string, Partial<EditorProfileDetail>> = {
  "1": {
    tagline: "Shorts & Reels specialist · 2M+ views edited",
    location: "Bangalore, India",
    bio: "I help creators turn raw mobile footage into scroll-stopping Shorts. Specializing in hook-first edits, kinetic captions, and trend-synced audio for Instagram & YouTube.",
    niches: ["Shorts", "Reels", "YouTube Shorts"],
    skills: ["CapCut Pro", "VN", "Motion captions", "Trend audio", "Color pop"],
  },
  "2": {
    tagline: "Esports & gaming montage editor",
    location: "Hyderabad, India",
    bio: "BGMI, Valorant, and Minecraft creators trust me for hype montages, clutch moments, and meme-timing that keeps viewers watching.",
    niches: ["Gaming", "Esports", "Montage"],
    deliveryTime: "24–48h",
  },
  "3": {
    tagline: "Podcast → viral Reels in 36h",
    location: "Pune, India",
    bio: "I clip long-form podcasts into vertical gold. Subtitles, speaker labels, and chapter hooks that perform on Reels and Shorts.",
    niches: ["Podcast", "Interview clips", "Reels"],
  },
};

export function getEditorProfile(id: string): EditorProfileDetail | null {
  const base = MOCK_EDITORS.find((e) => e.id === id);
  if (!base) return null;
  return buildProfile(base, PROFILE_OVERRIDES[id] ?? {});
}

export function getAllEditorProfiles(): EditorProfileDetail[] {
  return MOCK_EDITORS.map((e) => getEditorProfile(e.id)!);
}
