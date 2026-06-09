"use client";

import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/categories";
import { useProgress } from "../context/ProgressContext";

export default function Home() {
  const {
    solvedQuestions,
    bookmarkedQuestions,
  } = useProgress();

  const totalQuestions = 10;

  const progress = Math.round(
    (solvedQuestions.length / totalQuestions) * 100
  );

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-center text-blue-600 mb-10">
        Interview Preparation Platform
      </h1>

      {/* Dashboard Stats */}

      <div className="grid md:grid-cols-5 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-blue-600">
            {totalQuestions}
          </h2>

          <p className="text-gray-600 mt-2">
            DSA Questions
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-green-600">
            5
          </h2>

          <p className="text-gray-600 mt-2">
            Subjects
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-orange-600">
            {solvedQuestions.length}
          </h2>

          <p className="text-gray-600 mt-2">
            Solved Questions
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-yellow-600">
            {bookmarkedQuestions.length}
          </h2>

          <p className="text-gray-600 mt-2">
            Bookmarks
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-purple-600">
            {progress}%
          </h2>

          <p className="text-gray-600 mt-2">
            Progress
          </p>
        </div>

      </div>

      {/* Progress Bar */}

      <div className="bg-white p-6 rounded-xl shadow-lg mb-10">

        <h2 className="text-2xl font-bold mb-4 text-black">
          Overall Progress
        </h2>

        <div className="w-full bg-gray-200 rounded-full h-6">

          <div
            className="bg-green-500 h-6 rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <p className="mt-3 text-gray-700">
          {progress}% Completed
        </p>

        <button
          onClick={() => {
            localStorage.removeItem("solvedQuestions");
            localStorage.removeItem("bookmarkedQuestions");
            window.location.reload();
          }}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Reset Progress
        </button>

      </div>

      {/* Subject Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            title={category.title}
            description={category.description}
          />
        ))}

      </div>

    </main>
  );
}