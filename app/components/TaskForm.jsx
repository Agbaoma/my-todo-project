"use client";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TaskForm({ addTask, darkMode }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTask({ id: uuidv4(), text, completed: false });
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        placeholder="Add a new task..."
        className={`flex-1 p-2 rounded-lg border outline-none transition ${
          darkMode
            ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400"
            : "bg-white/70 border-gray-300 text-gray-800 focus:ring-2 focus:ring-purple-400"
        }`}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-purple-600 text-white px-4 rounded-lg hover:bg-purple-700 transition"
      >
        Add
      </button>
    </form>
  );
}
