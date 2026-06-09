"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is Normalization?",
    answer:
      "Normalization reduces redundancy and improves data integrity.",
  },
  {
    question: "Difference between Process and Thread?",
    answer:
      "A process is an independent program while a thread is a lightweight execution unit.",
  },
  {
    question: "What is HashMap?",
    answer:
      "HashMap stores key-value pairs with O(1) average lookup time.",
  },
  {
    question: "What is ACID Property?",
    answer:
      "Atomicity, Consistency, Isolation and Durability.",
  },
];

export default function MockInterviewPage() {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        Mock Interview
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-black mb-6">
          {questions[index].question}
        </h2>

        {showAnswer && (
          <div className="bg-green-100 border border-green-300 p-4 rounded-lg mb-6">
            <p className="text-black font-medium">
              {questions[index].answer}
            </p>
          </div>
        )}

        <div className="flex gap-4">

          <button
            onClick={() => setShowAnswer(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Show Answer
          </button>

          <button
            onClick={() => {
              setShowAnswer(false);
              setIndex(
                (prev) =>
                  (prev + 1) % questions.length
              );
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
          >
            Next Question
          </button>

        </div>

      </div>

    </main>
  );
}