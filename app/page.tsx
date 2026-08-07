"use client";

import { HeroSection } from "@/components/hero/hero-section";
import { FEATURED_TRACKS, LEARNING_RESOURCES } from "@/lib/data/bsit-data";
import {
  Code2,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  BookOpen,
  Sparkles,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  Layers,
  CheckCircle,
  Terminal,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-6 h-6 text-indigo-500" />;
      case "Cloud":
        return <Cloud className="w-6 h-6 text-blue-500" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-6 h-6 text-amber-500" />;
      default:
        return <Terminal className="w-6 h-6 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <HeroSection />

      {/* Specialization Tracks Deep-Dive Section */}
      <section id="tracks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200/60 dark:border-indigo-800/60 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Career Specializations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Choose Your BSIT Specialization Path
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto">
            Target high-paying industry roles by complementing your academic subjects with tailored hands-on skill tracks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_TRACKS.map((track) => (
            <div
              key={track.id}
              className="p-6 sm:p-8 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-500/40 transition-all duration-200 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60">
                    {getTrackIcon(track.iconName)}
                  </div>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300">
                    {track.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {track.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-1">
                    {track.tagline}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2.5 leading-relaxed">
                    {track.description}
                  </p>
                </div>

                {/* Skill Chips */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-mono font-semibold text-zinc-400 uppercase tracking-wider block">
                    Core Technologies & Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/50 dark:border-zinc-700/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <div className="text-xs text-zinc-500 font-mono">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">{track.moduleCount}</span> Modules • <span className="font-bold text-zinc-900 dark:text-zinc-100">{track.estimatedHours}h</span>
                </div>

                <a
                  href="#explorer"
                  className="px-4 py-2 text-xs font-semibold rounded-xl text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 transition-all flex items-center gap-1 group"
                >
                  <span>Start Track</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Learning Resources Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-gradient-to-br from-white via-zinc-50 to-indigo-50/20 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-indigo-950/20 space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200/60 dark:border-indigo-800/60 bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified Study Material</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
                Featured BSIT Learning Resources
              </h2>
            </div>
            <Link
              href="/resources"
              className="px-4 py-2 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 transition-colors flex items-center gap-1.5"
            >
              <span>View Resource Hub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEARNING_RESOURCES.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 space-y-3 hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    {res.type}
                  </span>
                  <span className="text-xs text-zinc-400">{res.category}</span>
                </div>

                <div>
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                    {res.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {res.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-zinc-400">
                  <span>By {res.author}</span>
                  <a
                    href={res.url}
                    onClick={(e) => {
                      if (res.url === "#") {
                        e.preventDefault();
                        alert(`Opening resource: ${res.title}`);
                      }
                    }}
                    className="font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    Access Resource <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capstone & Community Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl shadow-indigo-600/20">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-100 text-xs font-medium">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>BSIT Capstone & Peer Mentorship</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Accelerate Your BSIT Degree & Portfolio?
            </h2>
            <p className="text-indigo-100 text-sm leading-relaxed">
              Join thousands of BSIT students sharing capstone research, code repositories, and preparation guides for IT certification exams.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => alert("Welcome to BSIT Advance Learning! Registration form coming up.")}
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-white text-indigo-600 hover:bg-indigo-50 shadow-md transition-all text-center active:scale-95"
            >
              Join BSIT Student Hub
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
