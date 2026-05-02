"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Profile } from "@/lib/types";
import { getProfile } from "@/lib/storage";
import ProfilePreview from "@/components/ProfilePreview";
import { Edit3, BarChart3 } from "lucide-react";

export default function ClientProfile() {
  const params = useParams<{ slug: string[] }>();
  const username = params.slug?.[params.slug.length - 1] || "";
  const [profile, setProfile] = useState<Profile | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    if (!username) { setNotFound(true); return; }
    const found = getProfile(username);
    if (!found) { setNotFound(true); }
    else {
      setProfile(found);
      const currentUser = localStorage.getItem("linkfuse_current_user");
      setIsOwner(currentUser === username);
    }
  }, [username]);

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center px-4">
          <div className="text-6xl mb-4">🔗</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Page not found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">@{username || "this user"} doesn&apos;t exist yet.</p>
          <Link href="/create" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-colors">
            Claim this username
          </Link>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="animate-pulse text-gray-400 dark:text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {isOwner && (
        <div className="fixed bottom-4 right-4 z-50 flex gap-2">
          <Link href="/dashboard" className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-indigo-300 transition-colors">
            <BarChart3 className="w-4 h-4" />Dashboard
          </Link>
          <Link href="/create" className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 rounded-xl shadow-lg text-sm font-medium text-white transition-colors">
            <Edit3 className="w-4 h-4" />Edit Page
          </Link>
        </div>
      )}
      <div className="min-h-screen flex items-center justify-center py-8 px-4">
        <div className="w-72">
          <div className="phone-frame">
            <div className="phone-screen">
              <ProfilePreview profile={profile} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
