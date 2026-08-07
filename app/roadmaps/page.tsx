"use client";

import React, { useState } from "react";
import { ROADMAP_LEVELS, BSIT_SUBJECTS } from "@/lib/data/bsit-data";
import { BSITSubject } from "@/types";
import { SubjectDetailModal } from "@/components/subjects/subject-detail-modal";
import { Compass, CheckCircle2, ArrowRight, BookOpen, Layers } from "lucide-react";

export default function RoadmapsPage() {
  const [selectedSubject, setSelectedSubject] = useState<BSITSubject | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <Compass className="w-3.5 h-3.5" />
          <span>Curriculum Progression Map</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          BSIT Degree & Skill Roadmaps
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-2xl">
          Step-by-step roadmap from 1st-year computer architecture fundamentals to senior capstone deployment and industry specialization.
        </p>
      </div>

      {/* Level Cards */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {ROADMAP_LEVELS.map((lvl) => (
          <div
            key={lvl.level}
            className="p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6 shadow-2xs"
          >
            <div className="flex items-center gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-mono font-bold text-base flex items-center justify-center shrink-0 shadow-md">
                {lvl.level}
              </div>
              <div>
                <h2 className="font-bold text-xl text-zinc-900 dark:text-white">
                  {lvl.title}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{lvl.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lvl.nodes.map((node) => {
                const matchedSubject = BSIT_SUBJECTS.find((s) => s.code === node.subjectCode);

                return (
                  <div
                    key={node.id}
                    onClick={() => matchedSubject && setSelectedSubject(matchedSubject)}
                    className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-3 cursor-pointer hover:border-indigo-500/80 transition-all hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-base text-zinc-900 dark:text-white">
                        {node.title}
                      </span>
                      {node.status === "completed" && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      )}
                      {node.status === "in-progress" && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 font-semibold">
                          In Progress
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {node.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {node.subtopics.map((st) => (
                        <span
                          key={st}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    {matchedSubject && (
                      <div className="pt-2 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        <span>Launch {matchedSubject.code} Module</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedSubject && (
        <SubjectDetailModal
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}
    </div>
  );
}
