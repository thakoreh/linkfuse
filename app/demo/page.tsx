"use client";
import { useRouter } from "next/navigation";
import ProfilePreview from "@/components/ProfilePreview";
import { THEMES } from "@/lib/types";

const DEMO_PROFILES = {
  midnight: {
    username: "johndoe",
    displayName: "John Doe",
    bio: "Designer & Creator | Making the web beautiful, one pixel at a time",
    avatarUrl: "https://i.pravatar.cc/120?img=12",
    theme: "midnight" as const,
    links: [
      { id: "1", title: "My Portfolio", url: "#" },
      { id: "2", title: "Latest YouTube Video", url: "#" },
      { id: "3", title: "Free Design Resources", url: "#" },
      { id: "4", title: "Follow Me on Instagram", url: "#" },
    ],
    isPro: false,
    createdAt: new Date().toISOString(),
  },
  sunset: {
    username: "sarahsmith",
    displayName: "Sarah Smith",
    bio: "Photographer & Traveler | Chasing light around the world",
    avatarUrl: "https://i.pravatar.cc/120?img=5",
    theme: "sunset" as const,
    links: [
      { id: "1", title: "My Photography Portfolio", url: "#" },
      { id: "2", title: "Print Shop", url: "#" },
      { id: "3", title: "Workshop Waitlist", url: "#" },
      { id: "4", title: "Instagram", url: "#" },
      { id: "5", title: "Newsletter", url: "#" },
    ],
    isPro: false,
    createdAt: new Date().toISOString(),
  },
  ocean: {
    username: "mikechen",
    displayName: "Mike Chen",
    bio: "Developer & Tech YouTuber | 500K subscribers",
    avatarUrl: "https://i.pravatar.cc/120?img=8",
    theme: "ocean" as const,
    links: [
      { id: "1", title: "Latest Video", url: "#" },
      { id: "2", title: "GitHub", url: "#" },
      { id: "3", title: "My Courses", url: "#" },
      { id: "4", title: "Twitter", url: "#" },
    ],
    isPro: false,
    createdAt: new Date().toISOString(),
  },
};

export default function DemoPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            See LinkFuse in action
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Explore different themes and styles
          </p>
          <button
            onClick={() => router.push("/create")}
            className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-colors"
          >
            Create Your Own Free
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
          {Object.entries(DEMO_PROFILES).map(([theme, profile]) => (
            <div key={theme} className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                {THEMES[profile.theme as keyof typeof THEMES].name} Theme
              </p>
              <div className="w-64 mx-auto">
                <div className="phone-frame transform hover:scale-105 transition-transform">
                  <div className="phone-screen">
                    <ProfilePreview profile={profile} isPreview />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
