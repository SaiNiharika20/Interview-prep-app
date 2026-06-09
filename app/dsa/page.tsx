"use client";

import { useState } from "react";
import Link from "next/link";
import { dsaQuestions } from "../../data/dsaQuestions";

export default function DSAPage() {
  const [search, setSearch] = useState("");

  const filteredQuestions = dsaQuestions.filter((question) =>
    question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        DSA Questions
      </h1>

      <input
        type="text"
        placeholder="Search Question..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md p-3 border-2 border-gray-300 rounded-lg mb-6 bg-white text-black"
      />

      <div className="space-y-3">
        {filteredQuestions.map((question, index) => (
          <Link
            href={`/dsa/${question
              .toLowerCase()
              .replaceAll(" ", "-")}`}
            key={index}
          >
            <div className="bg-white p-4 rounded-lg shadow hover:bg-blue-50 hover:shadow-lg cursor-pointer text-black font-medium transition">
              {question}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}