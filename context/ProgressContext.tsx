"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type ProgressContextType = {
  solvedQuestions: string[];
  bookmarkedQuestions: string[];

  markSolved: (question: string) => void;
  toggleBookmark: (question: string) => void;
};

const ProgressContext =
  createContext<ProgressContextType | null>(null);

export function ProgressProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [solvedQuestions, setSolvedQuestions] =
    useState<string[]>([]);

  const [bookmarkedQuestions, setBookmarkedQuestions] =
    useState<string[]>([]);

  useEffect(() => {
    const savedSolved =
      localStorage.getItem("solvedQuestions");

    const savedBookmarks =
      localStorage.getItem("bookmarkedQuestions");

    if (savedSolved) {
      setSolvedQuestions(JSON.parse(savedSolved));
    }

    if (savedBookmarks) {
      setBookmarkedQuestions(
        JSON.parse(savedBookmarks)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "solvedQuestions",
      JSON.stringify(solvedQuestions)
    );
  }, [solvedQuestions]);

  useEffect(() => {
    localStorage.setItem(
      "bookmarkedQuestions",
      JSON.stringify(bookmarkedQuestions)
    );
  }, [bookmarkedQuestions]);

  const markSolved = (question: string) => {
    if (!solvedQuestions.includes(question)) {
      setSolvedQuestions([
        ...solvedQuestions,
        question,
      ]);
    }
  };

  const toggleBookmark = (question: string) => {
    if (bookmarkedQuestions.includes(question)) {
      setBookmarkedQuestions(
        bookmarkedQuestions.filter(
          (q) => q !== question
        )
      );
    } else {
      setBookmarkedQuestions([
        ...bookmarkedQuestions,
        question,
      ]);
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        solvedQuestions,
        bookmarkedQuestions,
        markSolved,
        toggleBookmark,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error(
      "useProgress must be used inside ProgressProvider"
    );
  }

  return context;
}