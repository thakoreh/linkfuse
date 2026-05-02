import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DarkModeInit from "@/components/DarkModeInit";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LinkFuse — The Link-in-Bio Tool for Creators",
  description: "Create a beautiful link-in-bio page in seconds. Free forever, no watermarks. Stand out with stunning themes and built-in analytics.",
  keywords: "link in bio, linktree alternative, creator tool, link page, bio link",
  openGraph: {
    title: "LinkFuse — The Link-in-Bio Tool for Creators",
    description: "Create a beautiful link-in-bio page in seconds. Free forever, no watermarks.",
    type: "website",
    url: "https://linkfuse.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkFuse — The Link-in-Bio Tool for Creators",
    description: "Create a beautiful link-in-bio page in seconds. Free forever, no watermarks.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors antialiased`}>
        <DarkModeInit />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
