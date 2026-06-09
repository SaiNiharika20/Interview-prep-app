"use client";

import { use } from "react";
import { useState } from "react";

import { questionDetails } from "../../../data/questionDetails";
import { useProgress } from "../../../context/ProgressContext";

export default function QuestionPage({
  params,
}: {
  params: Promise<{ dsaQuestion: string }>;
}) {
  const { dsaQuestion } = use(params);

  const {
    markSolved,
    toggleBookmark,
    bookmarkedQuestions,
  } = useProgress();

  const [solved, setSolved] = useState(false);

  const question =
    questionDetails[
      dsaQuestion as keyof typeof questionDetails
    ];

  const isBookmarked =
    bookmarkedQuestions.includes(
      dsaQuestion
    );

  if (!question) {
    return (
      <main className="p-10">
        <h1 className="text-3xl font-bold text-red-500">
          Question Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-blue-600 mb-6 capitalize">
          {dsaQuestion.replaceAll("-", " ")}
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-black">

          <div className="mb-6">

            <span className="font-bold text-lg">
              Difficulty:
            </span>

            <span
              className={`ml-3 px-4 py-1 rounded-full text-white ${
                question.difficulty === "Easy"
                  ? "bg-green-500"
                  : question.difficulty === "Medium"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            >
              {question.difficulty}
            </span>

          </div>

          <div className="mb-4">
            <strong>Pattern:</strong>
            <p>{question.pattern}</p>
          </div>

          <div className="mb-4">
            <strong>Logic:</strong>
            <p>{question.logic}</p>
          </div>

          <div className="mb-4">
            <strong>Time Complexity:</strong>
            <p>{question.time}</p>
          </div>

          <div className="mb-8">
            <strong>Space Complexity:</strong>
            <p>{question.space}</p>
          </div>

          <div className="flex gap-4">

            <button
              onClick={() =>
                toggleBookmark(dsaQuestion)
              }
              className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
            >
              {isBookmarked
                ? "★ Bookmarked"
                : "☆ Bookmark"}
            </button>

            {!solved ? (
              <button
                onClick={() => {
                  setSolved(true);
                  markSolved(dsaQuestion);
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Mark as Solved
              </button>
            ) : (
              <div className="bg-green-100 text-green-700 px-6 py-3 rounded-lg font-semibold">
                ✅ Question Solved
              </div>
            )}

          </div>

        </div>

      </div>

    </main>
  );
}