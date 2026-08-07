import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { GraduationCap, Heart, ExternalLink } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "BSIT Advance Learning | Bachelor of Science in Information Technology",
  description: "Enterprise learning platform for BSIT students featuring curriculum roadmaps, 4-year subject modules, and career specialization tracks in Full-Stack, Cloud, SecOps, and AI.",
  keywords: [
    "BSIT",
    "Information Technology",
    "Curriculum Roadmap",
    "Full-Stack Development",
    "Cloud Computing",
    "Cybersecurity",
    "Data Engineering",
    "CHED BSIT",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 selection:bg-indigo-500 selection:text-white transition-colors duration-200 flex flex-col justify-between antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div>
            <Navbar />
            <main className="flex-grow">{children}</main>
          </div>

          {/* Minimalist Footer */}
          <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 py-10 mt-16 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm tracking-tight text-zinc-900 dark:text-white">
                  BSIT Advance Learning
                </span>
                <span className="text-xs text-zinc-400">© {new Date().getFullYear()}</span>
              </div>

              <div className="flex items-center gap-6 text-xs text-zinc-500 dark:text-zinc-400">
                <a href="#explorer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Curriculum
                </a>
                <a href="#tracks" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Career Tracks
                </a>
                <a href="/resources" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Resource Hub
                </a>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1">
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="text-xs text-zinc-400 flex items-center gap-1">
                <span>Designed for BSIT Excellence</span>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
