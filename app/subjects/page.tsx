"use client";

import React, { useState } from "react";
import { BSIT_SUBJECTS } from "@/lib/data/bsit-data";
import { BSITSubject, YearLevel } from "@/types";
import { SubjectDetailModal } from "@/components/subjects/subject-detail-modal";
import { useUserProgress } from "@/hooks/use-user-progress";
import { BookOpen, CheckCircle2, Play, Search, GraduationCap } from "lucide-react";

export default function SubjectsPage() {
  const { isModuleCompleted } = useUserProgress();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<YearLevel | 0>(0);
  const [selectedSubject, setSelectedSubject] = useState<BSITSubject | null>(null);

  const filteredSubjects = BSIT_SUBJECTS.filter((subject) => {
    const matchesYear = selectedYear === 0 || subject.yearLevel === selectedYear;
    const matchesSearch =
      subject.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesYear && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header Banner */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>CHED BSIT Standard Curriculum</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          BSIT Core Subjects & Learning Modules
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-2xl">
          Comprehensive 4-year subject syllabus covering Introduction to Computing, Data Structures, Relational Databases, Systems Integration, and Capstone.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xs">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject code (CC101), title..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Year Filter Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {[0, 1, 2, 3, 4].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year as YearLevel | 0)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all ${
                selectedYear === year
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {year === 0 ? "All 4 Years" : `Year ${year}`}
            </button>
          ))}
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.map((subject) => {
          const completedCount = subject.modules.filter((m) => isModuleCompleted(m.id)).length;

          return (
            <div
              key={subject.id}
              onClick={() => setSelectedSubject(subject)}
              className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4 hover:border-indigo-500/80 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    {subject.code}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    Year {subject.yearLevel} • Sem {subject.semester} • {subject.units} Units
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                    {subject.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {subject.description}
                  </p>
                </div>

                {/* Modules List */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-zinc-400 font-semibold uppercase">
                    <span>Modules ({subject.modules.length})</span>
                    <span className="text-indigo-500 font-mono">
                      {completedCount}/{subject.modules.length} Done
                    </span>
                  </div>

                  {subject.modules.map((m) => {
                    const completed = isModuleCompleted(m.id);
                    return (
                      <div
                        key={m.id}
                        className={`flex items-center justify-between text-xs p-2 rounded-lg border ${
                          completed
                            ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300"
                            : "bg-zinc-50 dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {completed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          ) : (
                            <Play className="w-3 h-3 text-indigo-500 shrink-0" />
                          )}
                          <span className="truncate">{m.title}</span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                          {m.duration}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button className="w-full py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-2xs">
                Launch Subject Details & Reader
              </button>
            </div>
          );
        })}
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
