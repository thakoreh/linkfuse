"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Eye, Save, ArrowLeft, Palette, Check } from "lucide-react";
import { Profile, THEMES, ThemeOption, LinkItem } from "@/lib/types";
import { saveProfile, generateId, isValidUsername } from "@/lib/storage";
import ProfilePreview from "@/components/ProfilePreview";

const DEFAULT_LINK = { id: "", title: "", url: "" };

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState<"profile" | "preview">("profile");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [showThemePicker, setShowThemePicker] = useState(false);

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [theme, setTheme] = useState<ThemeOption>("midnight");
  const [links, setLinks] = useState<LinkItem[]>([
    { ...DEFAULT_LINK, id: generateId() },
  ]);

  const previewProfile: Profile = {
    username,
    displayName: displayName || "Your Name",
    bio: bio || "Your bio goes here",
    avatarUrl,
    theme,
    links: links.filter((l) => l.title || l.url),
    isPro: false,
    createdAt: new Date().toISOString(),
  };

  const addLink = () => {
    setLinks([...links, { ...DEFAULT_LINK, id: generateId() }]);
  };

  const removeLink = (id: string) => {
    if (links.length > 1) setLinks(links.filter((l) => l.id !== id));
  };

  const updateLink = (id: string, field: "title" | "url", value: string) => {
    setLinks(links.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  const handleSave = () => {
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }
    if (!isValidUsername(username)) {
      setError("Username must be 3-20 chars (letters, numbers, _ -)");
      return;
    }
    if (!displayName.trim()) {
      setError("Please enter your display name");
      return;
    }
    if (links.filter((l) => l.title).length === 0) {
      setError("Please add at least one link with a title");
      return;
    }

    setError("");
    setLoading(true);

    const profile: Profile = {
      username: username.toLowerCase().trim(),
      displayName: displayName.trim(),
      bio: bio.trim(),
      avatarUrl,
      theme,
      links: links.filter((l) => l.title || l.url),
      isPro: false,
      createdAt: new Date().toISOString(),
    };

    saveProfile(profile);
    setSaved(true);
    setLoading(false);

    setTimeout(() => {
      router.push(`/${profile.username}`);
    }, 800);
  };

  if (saved) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Your page is live!
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Redirecting to your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-500 transition-colors mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Create your LinkFuse page
            </h1>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(step === "profile" ? "preview" : "profile")}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:border-indigo-300 transition-colors"
            >
              <Eye className="w-4 h-4" />
              {step === "profile" ? "Preview" : "Edit"}
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-indigo-500/25"
            >
              <Save className="w-4 h-4" />
              {loading ? "Saving..." : "Publish Page"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div className={step === "profile" ? "block" : "hidden lg:block"}>
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Profile Details
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Username <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center">
                    <span className="inline-flex items-center px-3 py-2 rounded-l-lg border border-r-0 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-500">
                      linkfuse.app/
                    </span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                      placeholder="yourname"
                      maxLength={20}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-r-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Display Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Bio
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Designer & Creator | Making things people love"
                    rows={2}
                    maxLength={160}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Avatar URL
                  </label>
                  <input
                    type="url"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="https://example.com/avatar.jpg"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  {avatarUrl && (
                    <img src={avatarUrl} alt="Avatar preview" className="mt-2 w-12 h-12 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700" />
                  )}
                </div>

                {/* Theme picker */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Palette className="w-4 h-4" />
                      Theme
                    </span>
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => setShowThemePicker(!showThemePicker)}
                      className="w-full flex items-center gap-3 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <div className={`w-6 h-6 rounded-full ${Object.values(THEMES).find(t => t.name === THEMES[theme].name)?.bg || THEMES[theme].bg.replace("bg-", "bg-gradient-to-br from-").split("-")[0] + "-500"}`} />
                      <span>{THEMES[theme].name}</span>
                    </button>

                    {showThemePicker && (
                      <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xl z-10 grid grid-cols-3 gap-2">
                        {(Object.entries(THEMES) as [ThemeOption, typeof THEMES.midnight][]).map(([key, t]) => (
                          <button
                            key={key}
                            onClick={() => { setTheme(key); setShowThemePicker(false); }}
                            className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border-2 transition-all ${theme === key ? "border-indigo-500" : "border-transparent hover:border-gray-200 dark:border-gray-700"}`}
                          >
                            <div className={`w-10 h-10 rounded-full ${t.gradient}`} />
                            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">{t.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Links section */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Links</h3>
                  <span className="text-xs text-gray-400">{links.length} links</span>
                </div>

                <div className="space-y-3">
                  {links.map((link, i) => (
                    <div key={link.id} className="flex gap-2 items-start">
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={link.title}
                          onChange={(e) => updateLink(link.id, "title", e.target.value)}
                          placeholder={`Link ${i + 1} title`}
                          className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                        <input
                          type="url"
                          value={link.url}
                          onChange={(e) => updateLink(link.id, "url", e.target.value)}
                          placeholder="https://example.com"
                          className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </div>
                      <button
                        onClick={() => removeLink(link.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 mt-0.5"
                        disabled={links.length === 1}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {links.length < 20 && (
                  <button
                    onClick={addLink}
                    className="mt-3 w-full py-2.5 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-500 dark:text-gray-400 hover:border-indigo-400 hover:text-indigo-500 transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Link
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Preview */}
          <div className={step === "preview" ? "block" : "hidden lg:block"}>
            <div className="sticky top-24">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 text-center">
                Live Preview
              </p>
              <div className="w-72 mx-auto transform scale-[0.85] origin-top">
                <div className="phone-frame">
                  <div className="phone-screen">
                    <ProfilePreview profile={previewProfile} isPreview />
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-600 mt-4 text-center">
                This is how your page will look on mobile
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
