"use client";

import React, { useState } from "react";
import { LEARNING_RESOURCES } from "@/lib/data/bsit-data";
import { Sparkles, ExternalLink, Search, Bookmark, Check } from "lucide-react";

export default function ResourcesPage() {
  const [search, setSearch] = useState("");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(["res-1"]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = LEARNING_RESOURCES.filter(
    (res) =>
      res.title.toLowerCase().includes(search.toLowerCase()) ||
      res.category.toLowerCase().includes(search.toLowerCase()) ||
      res.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Tech Material</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          BSIT Resource Hub & Documentation
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-2xl">
          Verified study material, interactive lab playgrounds, developer cheat sheets, and official documentation.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search resources by title or category..."
          className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
        />
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((res) => {
          const isBookmarked = bookmarkedIds.includes(res.id);

          return (
            <div
              key={res.id}
              className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 hover:border-indigo-500/50 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    {res.type}
                  </span>

                  <button
                    onClick={() => toggleBookmark(res.id)}
                    className="p-1.5 text-zinc-400 hover:text-indigo-500 transition-colors"
                    title={isBookmarked ? "Remove bookmark" : "Bookmark resource"}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isBookmarked ? "fill-indigo-600 text-indigo-600" : ""}`}
                    />
                  </button>
                </div>

                <div>
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                    {res.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {res.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-400">By {res.author}</span>
                <a
                  href={res.url}
                  onClick={(e) => {
                    if (res.url === "#") {
                      e.preventDefault();
                      alert(`Launching interactive lab for: ${res.title}`);
                    }
                  }}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Open Material</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
