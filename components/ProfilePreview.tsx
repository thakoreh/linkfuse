"use client";
import { Profile, THEMES } from "@/lib/types";
import { ExternalLink } from "lucide-react";
import { trackClick } from "@/lib/storage";

interface Props {
  profile: Profile;
  isPreview?: boolean;
}

export default function ProfilePreview({ profile, isPreview = false }: Props) {
  const theme = THEMES[profile.theme] || THEMES.minimal;

  const handleLinkClick = (linkId: string) => {
    if (!isPreview) {
      trackClick(profile.username, linkId);
    }
  };

  return (
    <div className={`h-full w-full ${theme.bg} ${theme.text} flex flex-col overflow-y-auto`}>
      {/* Status bar mockup */}
      <div className="flex items-center justify-between px-4 py-2 text-xs opacity-60">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-4 h-2 border border-current rounded-sm" />
          <div className="w-4 h-2 border border-current rounded-sm" />
          <div className="w-6 h-3 border border-current rounded-sm" />
        </div>
      </div>

      {/* Profile content */}
      <div className="flex-1 flex flex-col items-center px-5 py-6 gap-4">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/30 shadow-lg flex-shrink-0">
          {profile.avatarUrl ? (
            <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-2xl">
                {profile.displayName.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Name & bio */}
        <div className="text-center">
          <h2 className="font-bold text-base leading-tight">{profile.displayName}</h2>
          <p className="text-xs opacity-70 mt-1 leading-snug line-clamp-2">{profile.bio}</p>
        </div>

        {/* Links */}
        <div className="w-full flex flex-col gap-2.5 mt-1">
          {profile.links.slice(0, isPreview ? 5 : 999).map((link) => (
            <a
              key={link.id}
              href={isPreview ? "#" : link.url}
              target={isPreview ? "_self" : "_blank"}
              rel="noopener noreferrer"
              onClick={() => handleLinkClick(link.id)}
              className="link-btn group flex items-center justify-between w-full py-2.5 px-4 rounded-xl bg-white/15 border border-white/20 text-sm font-medium backdrop-blur-sm hover:bg-white/25 active:scale-95"
            >
              <span className="truncate">{link.title}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 flex-shrink-0 ml-2 transition-opacity" />
            </a>
          ))}
        </div>

        {/* Footer */}
        {!isPreview && (
          <div className="mt-auto pt-2 text-center">
            <span className="text-[10px] opacity-30">Powered by LinkFuse</span>
          </div>
        )}
      </div>
    </div>
  );
}
