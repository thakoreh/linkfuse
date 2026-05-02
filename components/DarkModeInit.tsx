"use client";
import { useEffect } from "react";

export default function DarkModeInit() {
  useEffect(() => {
    // Check localStorage or system preference
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", isDark);
  }, []);
  return null;
}
