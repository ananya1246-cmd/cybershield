import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AcademyProgress } from "@/types/academy";
import { readStorage, writeStorage } from "@/lib/storage";

const STORAGE_KEY = "cybershield_progress_v1";

const DEFAULT_PROGRESS: AcademyProgress = {
  completedQuestionIds: [],
  correctQuestionIds: [],
  points: 0,
  streak: 0,
  bestStreak: 0,
  checklistStates: {},
};

interface ProgressContextValue {
  progress: AcademyProgress;
  recordAnswer: (questionId: string, isCorrect: boolean, pointsValue: number) => void;
  toggleChecklistItem: (listId: string, itemId: string) => void;
  resetChecklist: (listId: string) => void;
  resetAcademy: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<AcademyProgress>(() =>
    readStorage<AcademyProgress>(STORAGE_KEY, DEFAULT_PROGRESS)
  );

  useEffect(() => {
    writeStorage(STORAGE_KEY, progress);
  }, [progress]);

  const recordAnswer = (questionId: string, isCorrect: boolean, pointsValue: number) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedQuestionIds.includes(questionId);
      const alreadyCorrect = prev.correctQuestionIds.includes(questionId);
      const nextCompleted = alreadyDone
        ? prev.completedQuestionIds
        : [...prev.completedQuestionIds, questionId];
      const nextCorrect =
        isCorrect && !alreadyCorrect
          ? [...prev.correctQuestionIds, questionId]
          : prev.correctQuestionIds;
      const addedPoints = isCorrect && !alreadyCorrect ? pointsValue : 0;
      const nextStreak = alreadyDone ? prev.streak : isCorrect ? prev.streak + 1 : 0;

      return {
        ...prev,
        completedQuestionIds: nextCompleted,
        correctQuestionIds: nextCorrect,
        points: prev.points + addedPoints,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });
  };

  const toggleChecklistItem = (listId: string, itemId: string) => {
    setProgress((prev) => {
      const current = prev.checklistStates[listId] ?? [];
      const exists = current.includes(itemId);
      const updated = exists ? current.filter((id) => id !== itemId) : [...current, itemId];
      return {
        ...prev,
        checklistStates: {
          ...prev.checklistStates,
          [listId]: updated,
        },
      };
    });
  };

  const resetChecklist = (listId: string) => {
    setProgress((prev) => ({
      ...prev,
      checklistStates: {
        ...prev.checklistStates,
        [listId]: [],
      },
    }));
  };

  const resetAcademy = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      checklistStates: prev.checklistStates,
    }));
  };

  return (
    <ProgressContext.Provider
      value={{ progress, recordAnswer, toggleChecklistItem, resetChecklist, resetAcademy }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
