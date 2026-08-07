"use client";

import { useState, useEffect } from "react";

const PROGRESS_STORAGE_KEY = "bsit_advance_learning_progress_v1";

export function useUserProgress() {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        setCompletedModules(JSON.parse(saved));
      } else {
        // Default completed modules for fresh experience
        const defaultCompleted = ["m1", "m2", "m4"];
        setCompletedModules(defaultCompleted);
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(defaultCompleted));
      }
    } catch (e) {
      console.error("Failed to read progress from localStorage", e);
    }
  }, []);

  const toggleModuleCompletion = (moduleId: string) => {
    setCompletedModules((prev) => {
      const isAlreadyCompleted = prev.includes(moduleId);
      const updated = isAlreadyCompleted
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];

      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save progress", e);
      }
      return updated;
    });
  };

  const isModuleCompleted = (moduleId: string) => {
    return completedModules.includes(moduleId);
  };

  return {
    completedModules,
    toggleModuleCompletion,
    isModuleCompleted,
    mounted,
  };
}
