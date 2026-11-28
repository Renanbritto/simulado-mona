"use client";

import React, { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from "react";
import type { QuizAttempt, ReadingFontSize, ReadingTheme } from "@/types/study";

interface StudyStoreState {
  theme: ReadingTheme;
  fontSize: ReadingFontSize;
  sidebarCollapsed: boolean;
  completedTopics: string[];
  checkedArticles: string[];
  quizHistory: QuizAttempt[];
}

interface StudyContextValue extends StudyStoreState {
  setTheme: (theme: ReadingTheme) => void;
  setFontSize: (size: ReadingFontSize) => void;
  toggleSidebarCollapsed: () => void;
  toggleTopicCompleted: (topicId: string) => void;
  toggleArticleChecked: (articleId: string) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, "id" | "dateIso">) => void;
  clearProgress: () => void;
}

const STORAGE_KEY = "mona-simulado:state:v1";

const DEFAULT_STATE: StudyStoreState = {
  theme: "paper",
  fontSize: "md",
  sidebarCollapsed: false,
  completedTopics: [],
  checkedArticles: [],
  quizHistory: [],
};

let cachedRaw: string | null = null;
let cachedState: StudyStoreState = DEFAULT_STATE;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function readSnapshot(): StudyStoreState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = DEFAULT_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<StudyStoreState>;
    cachedState = {
      theme:
        parsed.theme === "paper" || parsed.theme === "sepia" || parsed.theme === "dark"
          ? parsed.theme
          : "paper",
      fontSize:
        parsed.fontSize === "sm" || parsed.fontSize === "md" || parsed.fontSize === "lg"
          ? parsed.fontSize
          : "md",
      sidebarCollapsed: Boolean(parsed.sidebarCollapsed),
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      checkedArticles: Array.isArray(parsed.checkedArticles) ? parsed.checkedArticles : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    };
    return cachedState;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerSnapshot(): StudyStoreState {
  return DEFAULT_STATE;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitChange();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function updateStore(updater: (prev: StudyStoreState) => StudyStoreState) {
  const prev = readSnapshot();
  const next = updater(prev);
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedState = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    cachedState = next;
  }
  emitChange();
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.dataset.fontSize = state.fontSize;
  }, [state.fontSize]);

  const setTheme = useCallback((theme: ReadingTheme) => {
    updateStore((prev) => ({ ...prev, theme }));
  }, []);

  const setFontSize = useCallback((fontSize: ReadingFontSize) => {
    updateStore((prev) => ({ ...prev, fontSize }));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    updateStore((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    updateStore((prev) => ({
      ...prev,
      completedTopics: prev.completedTopics.includes(topicId)
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId],
    }));
  }, []);

  const toggleArticleChecked = useCallback((articleId: string) => {
    updateStore((prev) => ({
      ...prev,
      checkedArticles: prev.checkedArticles.includes(articleId)
        ? prev.checkedArticles.filter((id) => id !== articleId)
        : [...prev.checkedArticles, articleId],
    }));
  }, []);

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttempt, "id" | "dateIso">) => {
      updateStore((prev) => ({
        ...prev,
        quizHistory: [
          {
            ...attempt,
            id: `${Date.now()}-${prev.quizHistory.length}`,
            dateIso: new Date().toISOString(),
          },
          ...prev.quizHistory,
        ].slice(0, 25),
      }));
    },
    []
  );

  const clearProgress = useCallback(() => {
    updateStore((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      fontSize: prev.fontSize,
    }));
  }, []);

  return (
    <StudyContext.Provider
      value={{
        ...state,
        setTheme,
        setFontSize,
        toggleSidebarCollapsed,
        toggleTopicCompleted,
        toggleArticleChecked,
        recordQuizAttempt,
        clearProgress,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error("useStudy deve ser usado dentro de StudyProvider");
  }
  return ctx;
}
