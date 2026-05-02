"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BarChart3, ExternalLink, Edit3, Trash2, Plus, ArrowLeft } from "lucide-react";
import { Profile } from "@/lib/types";
import { getProfiles, deleteProfile, getClicks } from "@/lib/storage";

export default function DashboardPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [clicks, setClicks] = useState<Record<string, Record<string, number>>>({});

  const load = () => {
    const data = getProfiles();
    setProfiles(data);
    const allClicks: Record<string, Record<string, number>> = {};
    data.forEach((p) => {
      allClicks[p.username] = getClicks(p.username);
    });
    setClicks(allClicks);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = (username: string) => {
    if (confirm(`Delete @${username}'s page? This cannot be undone.`)) {
      deleteProfile(username);
      load();
    }
  };

  const getTotalClicks = (username: string) => {
    const userClicks = clicks[username] || {};
    return Object.values(userClicks).reduce((a, b) => a + b, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Your Dashboard
            </h1>
            <p className="mt-1 text-gray-500 dark:text-gray-400">
              Manage your LinkFuse pages
            </p>
          </div>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-500/25"
          >
            <Plus className="w-4 h-4" />
            New Page
          </Link>
        </div>

        {/* Stats overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-lg">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Pages</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{profiles.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 rounded-lg">
                <ExternalLink className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Clicks</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profiles.reduce((sum, p) => sum + getTotalClicks(p.username), 0)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 dark:bg-purple-950/50 rounded-lg">
                <BarChart3 className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Links</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profiles.reduce((sum, p) => sum + p.links.length, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pages list */}
        {profiles.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">🔗</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              No pages yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Create your first LinkFuse page and start sharing your links.
            </p>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Your First Page
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {profiles.map((profile) => (
              <div
                key={profile.username}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                {/* Profile info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-indigo-400 to-purple-500 flex-shrink-0">
                    {profile.avatarUrl ? (
                      <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                        {profile.displayName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                      {profile.displayName}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      linkfuse.app/{profile.username}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {getTotalClicks(profile.username)}
                    </p>
                    <p className="text-xs text-gray-400">clicks</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {profile.links.length}
                    </p>
                    <p className="text-xs text-gray-400">links</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    profile.isPro
                      ? "bg-purple-100 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                  }`}>
                    {profile.isPro ? "Pro" : "Free"}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <a
                    href={`/${profile.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-indigo-500 transition-colors"
                    title="View page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <Link
                    href="/create"
                    className="p-2 text-gray-400 hover:text-indigo-500 transition-colors"
                    title="Edit page"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(profile.username)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Delete page"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
