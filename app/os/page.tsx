"use client";

import { useState } from "react";
import { osQuestions } from "../../data/osQuestions";

export default function OSPage() {
  const [search, setSearch] = useState("");

  const filteredQuestions = osQuestions.filter((question) =>
    question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Operating System Questions
      </h1>

      <input
        type="text"
        placeholder="Search Question..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md p-3 border rounded-lg mb-6 bg-white text-black"
      />

      <div className="space-y-3">
        {filteredQuestions.map((question, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow text-black"
          >
            {question}
          </div>
        ))}
      </div>

    </main>
  );
}