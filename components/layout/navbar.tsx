"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import {
  GraduationCap,
  BookOpen,
  Compass,
  Layers,
  Users,
  Search,
  Menu,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Curriculum Roadmaps", href: "/roadmaps", icon: Compass },
    { name: "Subjects & Modules", href: "/subjects", icon: BookOpen },
    { name: "Specialization Tracks", href: "/#tracks", icon: Layers },
    { name: "Learning Resources", href: "/resources", icon: Sparkles },
    { name: "Student Community", href: "/community", icon: Users },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group focus:outline-none">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 p-0.5 shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-base tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-1.5">
              BSIT <span className="text-indigo-600 dark:text-indigo-400 font-bold">Advance</span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase leading-none">
              Learning Hub
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg transition-all duration-150 flex items-center gap-1.5 ${
                  isActive
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/50 font-semibold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100/80 dark:hover:bg-zinc-900/60"
                }`}
              >
                <Icon className="w-4 h-4 opacity-70" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Search, Theme Toggle, Auth */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Shortcut trigger */}
          <button
            onClick={() => alert("Quick Search activated! Search subjects, tracks, and resources.")}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors focus:outline-none"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search resources...</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold text-zinc-400 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* User Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <button className="px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors">
              Sign In
            </button>
            <Link
              href="/#tracks"
              className="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm shadow-indigo-600/30 transition-all duration-150 flex items-center gap-1 group active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-4 py-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <Icon className="w-4 h-4 text-indigo-500" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-2">
            <button
              onClick={() => alert("Search shortcut")}
              className="flex items-center justify-between w-full px-3 py-2 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5" /> Search BSIT subjects...
              </span>
              <kbd className="font-mono text-[10px]">⌘K</kbd>
            </button>
            <div className="flex gap-2 pt-1">
              <button className="flex-1 py-2 text-xs font-medium text-center border border-zinc-200 dark:border-zinc-800 rounded-lg">
                Sign In
              </button>
              <Link
                href="/#tracks"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2 text-xs font-semibold text-center text-white bg-indigo-600 rounded-lg"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
