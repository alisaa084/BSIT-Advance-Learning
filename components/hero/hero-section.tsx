"use client";

import React, { useState } from "react";
import { FEATURED_TRACKS, BSIT_SUBJECTS, ROADMAP_LEVELS } from "@/lib/data/bsit-data";
import { SpecializationTrack, BSITSubject, SubjectModule, YearLevel } from "@/types";
import { SubjectDetailModal } from "@/components/subjects/subject-detail-modal";
import { ModuleViewerModal } from "@/components/subjects/module-viewer-modal";
import { useUserProgress } from "@/hooks/use-user-progress";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  BookOpen,
  Terminal,
  ChevronRight,
  Clock,
  Layers,
  Search,
  Play,
  Award,
} from "lucide-react";

export function HeroSection() {
  const { isModuleCompleted, completedModules } = useUserProgress();
  const [selectedYear, setSelectedYear] = useState<YearLevel | 0>(0);
  const [activeTab, setActiveTab] = useState<"tracks" | "curriculum" | "roadmap">("curriculum");

  // Modals state
  const [selectedSubject, setSelectedSubject] = useState<BSITSubject | null>(null);
  const [activeModuleState, setActiveModuleState] = useState<{
    subject: BSITSubject;
    module: SubjectModule;
  } | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<SpecializationTrack | null>(FEATURED_TRACKS[0]);

  // Icon map lookup
  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5 text-indigo-500" />;
      case "Cloud":
        return <Cloud className="w-5 h-5 text-blue-500" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-5 h-5 text-amber-500" />;
      default:
        return <Terminal className="w-5 h-5 text-indigo-500" />;
    }
  };

  const filteredSubjects = selectedYear === 0
    ? BSIT_SUBJECTS
    : BSIT_SUBJECTS.filter((s) => s.yearLevel === selectedYear);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Background Subtle Gradient Lights */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-indigo-500/10 via-violet-500/5 to-transparent blur-3xl opacity-70 dark:opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-200/80 dark:border-indigo-800/80 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            <span>Empowering Next-Gen Information Technology Leaders</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
            Master BSIT Curriculum &{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-400 bg-clip-text text-transparent">
              High-Demand Tech Tracks
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-normal max-w-2xl mx-auto leading-relaxed">
            Accelerate your BSIT degree with industry-aligned roadmaps, hands-on subject modules, and career specialization tracks in Full-Stack Engineering, Cloud, SecOps, and AI.
          </p>

          {/* Call To Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#explorer"
              onClick={() => setActiveTab("curriculum")}
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/25 transition-all duration-150 flex items-center justify-center gap-2 group active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse 4-Year BSIT Subjects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#explorer"
              onClick={() => setActiveTab("tracks")}
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-all duration-150 flex items-center justify-center gap-2"
            >
              <Layers className="w-4 h-4 text-zinc-400" />
              <span>Explore Specialization Tracks</span>
            </a>
          </div>

          {/* Real Progress Counter Bar */}
          <div className="pt-4 max-w-xl mx-auto">
            <div className="p-3 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 shadow-2xs">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-500" /> Your Active Progress: {completedModules.length} Modules Completed
              </span>
              <button
                onClick={() => setSelectedSubject(BSIT_SUBJECTS[0])}
                className="text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Launch CC101
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Explorer Section */}
        <div id="explorer" className="mt-12 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80">
          {/* Tab Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl w-full sm:w-auto">
              <button
                onClick={() => setActiveTab("curriculum")}
                className={`flex-1 sm:flex-none px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "curriculum"
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                Curriculum Subjects ({BSIT_SUBJECTS.length})
              </button>

              <button
                onClick={() => setActiveTab("tracks")}
                className={`flex-1 sm:flex-none px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "tracks"
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                Specialization Tracks ({FEATURED_TRACKS.length})
              </button>

              <button
                onClick={() => setActiveTab("roadmap")}
                className={`flex-1 sm:flex-none px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === "roadmap"
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                Structured Roadmap
              </button>
            </div>

            {/* Year Filters (only visible when in curriculum tab) */}
            {activeTab === "curriculum" && (
              <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                <span className="text-xs text-zinc-400 font-mono mr-1">Year:</span>
                {[0, 1, 2, 3, 4].map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year as YearLevel | 0)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all ${
                      selectedYear === year
                        ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                        : "border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300"
                    }`}
                  >
                    {year === 0 ? "All Years" : `${year}st Year`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* TAB 1: BSIT Curriculum Subjects List (FULLY INTERACTIVE ON CLICK!) */}
          {activeTab === "curriculum" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSubjects.map((subject) => {
                const subjectCompletedCount = subject.modules.filter((m) => isModuleCompleted(m.id)).length;

                return (
                  <div
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject)}
                    className="group relative p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 space-y-4 hover:border-indigo-500/80 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          {subject.code}
                        </span>
                        <span className="text-xs font-medium text-zinc-400">
                          {subject.yearLevel}st Year • Sem {subject.semester}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {subject.title}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed line-clamp-2">
                          {subject.description}
                        </p>
                      </div>

                      {/* Learning Modules Interactive List */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block">
                            Learning Modules ({subject.modules.length})
                          </span>
                          <span className="text-[10px] font-mono text-emerald-500">
                            {subjectCompletedCount}/{subject.modules.length} Done
                          </span>
                        </div>

                        {subject.modules.map((m) => {
                          const completed = isModuleCompleted(m.id);
                          return (
                            <div
                              key={m.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveModuleState({ subject, module: m });
                              }}
                              className={`flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg border transition-all cursor-pointer ${
                                completed
                                  ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300"
                                  : "bg-zinc-50 dark:bg-zinc-800/40 border-zinc-100 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400"
                              }`}
                            >
                              <div className="flex items-center gap-2 truncate">
                                {completed ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                ) : (
                                  <Play className="w-3 h-3 text-indigo-500 shrink-0" />
                                )}
                                <span className="truncate font-medium">{m.title}</span>
                              </div>
                              <span className="text-[10px] font-mono text-zinc-400 shrink-0 ml-2">
                                {m.duration}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-3 mt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>View Course Details</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: Specialization Tracks Grid */}
          {activeTab === "tracks" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {FEATURED_TRACKS.map((track) => {
                const isSelected = selectedTrack?.id === track.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => setSelectedTrack(track)}
                    className={`group relative p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "border-indigo-500/80 dark:border-indigo-500/80 bg-indigo-50/30 dark:bg-indigo-950/20 ring-2 ring-indigo-500/20 shadow-md"
                        : "border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 hover:border-zinc-300 dark:hover:border-zinc-700"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50">
                          {getTrackIcon(track.iconName)}
                        </div>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                          {track.difficulty}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {track.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                          {track.tagline}
                        </p>
                      </div>

                      {/* Skill Badges */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {track.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {track.estimatedHours}h estimated
                      </span>
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                        Explore <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: Structured Roadmap Progression */}
          {activeTab === "roadmap" && (
            <div className="space-y-6 max-w-4xl mx-auto">
              {ROADMAP_LEVELS.map((lvl) => (
                <div
                  key={lvl.level}
                  className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                      {lvl.level}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
                        {lvl.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{lvl.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {lvl.nodes.map((node) => {
                      const matchedSubject = BSIT_SUBJECTS.find((s) => s.code === node.subjectCode);

                      return (
                        <div
                          key={node.id}
                          onClick={() => matchedSubject && setSelectedSubject(matchedSubject)}
                          className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30 space-y-2 cursor-pointer hover:border-indigo-500/50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                              {node.title}
                            </span>
                            {node.status === "completed" && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            )}
                            {node.status === "in-progress" && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">{node.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Render Subject Detail Drawer when clicked */}
      {selectedSubject && (
        <SubjectDetailModal
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}

      {/* Render Module Viewer Modal when clicked directly */}
      {activeModuleState && (
        <ModuleViewerModal
          subject={activeModuleState.subject}
          module={activeModuleState.module}
          onClose={() => setActiveModuleState(null)}
        />
      )}
    </section>
  );
}
