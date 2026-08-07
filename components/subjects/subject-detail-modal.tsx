"use client";

import React, { useState } from "react";
import { BSITSubject, SubjectModule } from "@/types";
import { ModuleViewerModal } from "./module-viewer-modal";
import { useUserProgress } from "@/hooks/use-user-progress";
import {
  X,
  BookOpen,
  Clock,
  CheckCircle2,
  Circle,
  Play,
  Briefcase,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";

interface SubjectDetailModalProps {
  subject: BSITSubject;
  onClose: () => void;
}

export function SubjectDetailModal({ subject, onClose }: SubjectDetailModalProps) {
  const { isModuleCompleted, toggleModuleCompletion } = useUserProgress();
  const [activeModule, setActiveModule] = useState<SubjectModule | null>(null);

  const completedCount = subject.modules.filter((m) => isModuleCompleted(m.id)).length;
  const progressPercent = Math.round((completedCount / subject.modules.length) * 100) || 0;

  return (
    <>
      <div className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
        <div className="relative w-full max-w-3xl max-h-[85vh] bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-indigo-600 text-white shadow-2xs">
                  {subject.code}
                </span>
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {subject.yearLevel}st Year • Semester {subject.semester} • {subject.units} Units
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                {subject.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar Header */}
          <div className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-indigo-50/30 dark:bg-indigo-950/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <GraduationCap className="w-4 h-4 text-indigo-500" />
              <span>
                Subject Progress: {completedCount} of {subject.modules.length} Modules Completed ({progressPercent}%)
              </span>
            </div>

            <div className="w-32 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Overview */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                Course Description
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-zinc-950/50 p-4 rounded-2xl border border-zinc-200/60 dark:border-zinc-800">
                {subject.description}
              </p>
            </div>

            {/* Career Relevance */}
            {subject.careerRelevance && (
              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/70 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  <Briefcase className="w-4 h-4 text-indigo-500" />
                  <span>Career & Industry Impact</span>
                </div>
                <p className="text-xs text-indigo-900 dark:text-indigo-200">
                  {subject.careerRelevance}
                </p>
              </div>
            )}

            {/* Modules List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  <span>Curriculum Learning Modules ({subject.modules.length})</span>
                </h3>
                <span className="text-xs text-zinc-400 font-mono">Click module to launch reader</span>
              </div>

              <div className="space-y-2.5">
                {subject.modules.map((m, idx) => {
                  const completed = isModuleCompleted(m.id);

                  return (
                    <div
                      key={m.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        completed
                          ? "border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/10"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-indigo-500/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleModuleCompletion(m.id);
                          }}
                          className="mt-0.5 text-zinc-400 hover:text-emerald-500 transition-colors"
                          title={completed ? "Mark incomplete" : "Mark complete"}
                        >
                          {completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>

                        <div className="space-y-0.5">
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                            <span>
                              Module {idx + 1}: {m.title}
                            </span>
                          </h4>
                          {m.description && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                              {m.description}
                            </p>
                          )}
                          <div className="flex items-center gap-3 text-[11px] text-zinc-400 font-mono pt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {m.duration}
                            </span>
                            <span>•</span>
                            <span>{m.topicsCount} Topics</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveModule(m)}
                        className="self-end sm:self-center px-4 py-2 text-xs font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm transition-all flex items-center gap-1.5 shrink-0 group active:scale-95"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Launch Module</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 flex items-center justify-between text-xs text-zinc-500">
            <span>Tags: {subject.tags.join(", ")}</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Module Reader Viewer Sub-modal */}
      {activeModule && (
        <ModuleViewerModal
          subject={subject}
          module={activeModule}
          onClose={() => setActiveModule(null)}
        />
      )}
    </>
  );
}
