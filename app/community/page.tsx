"use client";

import React, { useState } from "react";
import { Users, MessageSquare, Heart, Share2, Sparkles, Send } from "lucide-react";

export default function CommunityPage() {
  const [posts, setPosts] = useState([
    {
      id: "p1",
      author: "Alex Rivera (4th Year BSIT)",
      avatar: "AR",
      time: "2 hours ago",
      title: "Tips for passing CC201 Data Structures & Algorithms",
      body: "Focus heavily on binary search trees, graph BFS/DFS traversals, and dynamic programming memoization. Practicing LeetCode mediums really helped with our midterms!",
      likes: 24,
      comments: 7,
      liked: false,
    },
    {
      id: "p2",
      author: "Maria Santos (3rd Year BSIT)",
      avatar: "MS",
      time: "5 hours ago",
      title: "Looking for Capstone Team Members (Full-Stack Next.js + PostgreSQL)",
      body: "We are building an AI-powered student laboratory scheduler for our SIA101 capstone project. Looking for 1 backend engineer familiar with Prisma ORM!",
      likes: 18,
      comments: 12,
      liked: false,
    },
  ]);

  const [newPostText, setNewPostText] = useState("");

  const handleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
              liked: !p.liked,
            }
          : p
      )
    );
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    setPosts([
      {
        id: `p-${Date.now()}`,
        author: "You (BSIT Student)",
        avatar: "ME",
        time: "Just now",
        title: "Community Post",
        body: newPostText,
        likes: 0,
        comments: 0,
        liked: false,
      },
      ...posts,
    ]);
    setNewPostText("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>Peer Peer Student Network</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          BSIT Student Community & Discussions
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-2xl">
          Connect with fellow BSIT students across year levels to share study notes, team up for Capstone projects, and discuss IT certifications.
        </p>
      </div>

      {/* Post Creation Card */}
      <form
        onSubmit={handleCreatePost}
        className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3 shadow-2xs"
      >
        <textarea
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="Share a study tip, ask a question about CC101/SIA101, or look for Capstone teammates..."
          rows={3}
          className="w-full p-3 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />

        <div className="flex items-center justify-between">
          <span className="text-[11px] text-zinc-400">Posts are visible to all BSIT members.</span>
          <button
            type="submit"
            disabled={!newPostText.trim()}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 transition-all flex items-center gap-1.5 shadow-2xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Post to Community</span>
          </button>
        </div>
      </form>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                  {post.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{post.author}</h4>
                  <span className="text-[11px] text-zinc-400">{post.time}</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">{post.title}</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{post.body}</p>
            </div>

            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-4 text-xs text-zinc-500">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-1.5 transition-colors ${
                  post.liked ? "text-rose-500 font-bold" : "hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <Heart className={`w-4 h-4 ${post.liked ? "fill-rose-500" : ""}`} />
                <span>{post.likes} Likes</span>
              </button>

              <button className="flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments} Comments</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
