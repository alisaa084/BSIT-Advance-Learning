"use client";

import React, { useState } from "react";
import { SubjectModule, BSITSubject } from "@/types";
import { useUserProgress } from "@/hooks/use-user-progress";
import {
  X,
  CheckCircle2,
  Circle,
  BookOpen,
  Clock,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Code,
  Award,
} from "lucide-react";

interface ModuleViewerModalProps {
  subject: BSITSubject;
  module: SubjectModule;
  onClose: () => void;
}

export function ModuleViewerModal({ subject, module, onClose }: ModuleViewerModalProps) {
  const { isModuleCompleted, toggleModuleCompletion } = useUserProgress();
  const isCompleted = isModuleCompleted(module.id);

  const lessons = module.lessons || [];
  const quizQuestions = module.quiz || [];

  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"lessons" | "quiz">("lessons");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const currentLesson = lessons[activeLessonIndex];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-start justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                {subject.code}
              </span>
              <span className="text-xs text-zinc-400 font-medium">{subject.title}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
              {module.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleModuleCompletion(module.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isCompleted
                  ? "bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Module Completed</span>
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" />
                  <span>Mark Complete</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-6 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-950/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("lessons")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === "lessons"
                  ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interactive Lessons ({lessons.length})</span>
            </button>

            {quizQuestions.length > 0 && (
              <button
                onClick={() => setActiveTab("quiz")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  activeTab === "quiz"
                    ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-2xs"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Practice Quiz ({quizQuestions.length})</span>
              </button>
            )}
          </div>

          <div className="text-xs text-zinc-400 font-mono flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{module.duration}</span>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === "lessons" && (
            <>
              {lessons.length > 0 ? (
                <div className="space-y-6">
                  {/* Lesson Topic Tabs selector */}
                  {lessons.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-2 border-b border-zinc-100 dark:border-zinc-800">
                      {lessons.map((lesson, idx) => (
                        <button
                          key={lesson.id}
                          onClick={() => setActiveLessonIndex(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                            activeLessonIndex === idx
                              ? "bg-indigo-600 text-white font-semibold shadow-2xs"
                              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200"
                          }`}
                        >
                          Lesson {idx + 1}: {lesson.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Active Lesson Display */}
                  {currentLesson && (
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                          Topic {activeLessonIndex + 1} of {lessons.length}
                        </span>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">
                          {currentLesson.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                          {currentLesson.summary}
                        </p>
                      </div>

                      {/* Lesson Markdown Content */}
                      <div className="prose prose-zinc dark:prose-invert max-w-none text-sm leading-relaxed space-y-3 bg-zinc-50 dark:bg-zinc-950/60 p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
                        {currentLesson.contentMarkdown.split("\n\n").map((para, i) => (
                          <p key={i} className="text-zinc-700 dark:text-zinc-300">
                            {para}
                          </p>
                        ))}
                      </div>

                      {/* Code Snippet Box */}
                      {currentLesson.codeSnippet && (
                        <div className="space-y-2">
                          <span className="text-xs font-mono font-semibold text-zinc-400 flex items-center gap-1.5">
                            <Code className="w-3.5 h-3.5 text-indigo-500" />
                            <span>Code Snippet Example</span>
                          </span>
                          <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-xs overflow-x-auto border border-zinc-800">
                            <code>{currentLesson.codeSnippet}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <BookOpen className="w-10 h-10 text-zinc-400 mx-auto opacity-50" />
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {module.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
                    {module.description || "Comprehensive hands-on study guide for BSIT students."}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Quiz Tab */}
          {activeTab === "quiz" && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Knowledge Check Quiz
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Test your understanding of {module.title}.
                </p>
              </div>

              <div className="space-y-6">
                {quizQuestions.map((q, qIdx) => {
                  const selectedOpt = selectedAnswers[q.id];
                  const isCorrect = selectedOpt === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 space-y-4"
                    >
                      <h4 className="font-semibold text-sm text-zinc-900 dark:text-white flex items-start gap-2">
                        <span className="font-mono text-indigo-500 font-bold">{qIdx + 1}.</span>
                        <span>{q.question}</span>
                      </h4>

                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selectedOpt === optIdx;
                          let btnStyle = "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300";

                          if (quizSubmitted) {
                            if (optIdx === q.correctIndex) {
                              btnStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 font-semibold";
                            } else if (isOptionSelected && !isCorrect) {
                              btnStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400";
                            }
                          } else if (isOptionSelected) {
                            btnStyle = "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-semibold";
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`w-full p-3 rounded-xl text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && optIdx === q.correctIndex && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className="p-3 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-800 dark:text-indigo-300">
                          <span className="font-bold">Explanation: </span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quiz Submit & Score */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                {quizSubmitted ? (
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    <Award className="w-5 h-5" />
                    <span>
                      Score: {calculateScore()} / {quizQuestions.length} ({Math.round((calculateScore() / quizQuestions.length) * 100)}%)
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-zinc-400">Answer all questions to submit.</span>
                )}

                <button
                  onClick={() => setQuizSubmitted(true)}
                  disabled={Object.keys(selectedAnswers).length < quizQuestions.length || quizSubmitted}
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  {quizSubmitted ? "Submitted" : "Check Quiz Answers"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Navigation */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 flex items-center justify-between text-xs">
          <button
            onClick={() => setActiveLessonIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeLessonIndex === 0 || activeTab === "quiz"}
            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 disabled:opacity-40 flex items-center gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Topic
          </button>

          <span className="text-zinc-400 font-mono">
            Topic {activeLessonIndex + 1} of {Math.max(1, lessons.length)}
          </span>

          <button
            onClick={() => setActiveLessonIndex((prev) => Math.min(lessons.length - 1, prev + 1))}
            disabled={activeLessonIndex >= lessons.length - 1 || activeTab === "quiz"}
            className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 disabled:opacity-40 flex items-center gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Next Topic <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
