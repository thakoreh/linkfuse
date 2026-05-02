import { Profile, STORAGE_KEY, CURRENT_USER_KEY } from "./types";

export function getProfiles(): Profile[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: Profile[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

export function getProfile(username: string): Profile | null {
  const profiles = getProfiles();
  return profiles.find((p) => p.username.toLowerCase() === username.toLowerCase()) || null;
}

export function saveProfile(profile: Profile): void {
  const profiles = getProfiles();
  const idx = profiles.findIndex((p) => p.username === profile.username);
  if (idx >= 0) {
    profiles[idx] = profile;
  } else {
    profiles.push(profile);
  }
  saveProfiles(profiles);
  // Track this as the current user
  localStorage.setItem(CURRENT_USER_KEY, profile.username);
}

export function deleteProfile(username: string): void {
  const profiles = getProfiles().filter((p) => p.username !== username);
  saveProfiles(profiles);
}

export function getCurrentUsername(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9_-]{3,20}$/.test(username);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function trackClick(username: string, linkId: string): void {
  if (typeof window === "undefined") return;
  const key = `linkfuse_clicks_${username}`;
  try {
    const clicks = JSON.parse(localStorage.getItem(key) || "{}");
    clicks[linkId] = (clicks[linkId] || 0) + 1;
    localStorage.setItem(key, JSON.stringify(clicks));
  } catch {}
}

export function getClicks(username: string): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const data = localStorage.getItem(`linkfuse_clicks_${username}`);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}
