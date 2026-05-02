export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon?: string;
}

export interface Profile {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
  theme: ThemeOption;
  links: LinkItem[];
  isPro: boolean;
  createdAt: string;
}

export type ThemeOption =
  | "midnight"
  | "sunset"
  | "ocean"
  | "forest"
  | "lavender"
  | "minimal";

export const THEMES = {
  midnight: {
    name: "Midnight",
    bg: "bg-gray-950",
    text: "text-white",
    cardBg: "bg-gray-900",
    cardBorder: "border-gray-800",
    accent: "from-indigo-500 to-purple-600",
    gradient: "bg-gradient-to-br from-gray-900 via-gray-950 to-black",
  },
  sunset: {
    name: "Sunset",
    bg: "bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600",
    text: "text-white",
    cardBg: "bg-white/20",
    cardBorder: "border-white/30",
    accent: "from-yellow-400 to-orange-500",
    gradient: "bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600",
  },
  ocean: {
    name: "Ocean",
    bg: "bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400",
    text: "text-white",
    cardBg: "bg-white/20",
    cardBorder: "border-white/30",
    accent: "from-blue-400 to-cyan-400",
    gradient: "bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400",
  },
  forest: {
    name: "Forest",
    bg: "bg-gradient-to-br from-emerald-700 via-green-600 to-teal-500",
    text: "text-white",
    cardBg: "bg-white/20",
    cardBorder: "border-white/30",
    accent: "from-green-400 to-emerald-500",
    gradient: "bg-gradient-to-br from-emerald-700 via-green-600 to-teal-500",
  },
  lavender: {
    name: "Lavender",
    bg: "bg-gradient-to-br from-purple-600 via-violet-500 to-fuchsia-500",
    text: "text-white",
    cardBg: "bg-white/20",
    cardBorder: "border-white/30",
    accent: "from-purple-400 to-pink-400",
    gradient: "bg-gradient-to-br from-purple-600 via-violet-500 to-fuchsia-500",
  },
  minimal: {
    name: "Minimal",
    bg: "bg-white",
    text: "text-gray-900",
    cardBg: "bg-gray-50",
    cardBorder: "border-gray-200",
    accent: "from-gray-900 to-gray-600",
    gradient: "bg-gradient-to-br from-gray-100 via-white to-gray-50",
  },
};

export const STORAGE_KEY = "linkfuse_profiles";
export const CURRENT_USER_KEY = "linkfuse_current_user";
