"use client";

import { useState, useEffect } from "react";

export default function NotesPage() {
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved =
      localStorage.getItem("interviewNotes");

    if (saved) {
      setNotes(saved);
    }
  }, []);

  const saveNotes = () => {
    localStorage.setItem(
      "interviewNotes",
      notes
    );

    alert("Notes Saved Successfully");
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Interview Notes
      </h1>

      <textarea
        value={notes}
        onChange={(e) =>
          setNotes(e.target.value)
        }
        className="w-full h-80 p-4 border rounded-lg bg-white text-black"
      />

      <button
        onClick={saveNotes}
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Save Notes
      </button>

    </main>
  );
}