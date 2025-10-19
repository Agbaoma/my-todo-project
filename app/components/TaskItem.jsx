"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Circle, Trash2, Edit3, Save } from "lucide-react";

export default function TaskItem({
  task,
  toggleComplete,
  deleteTask,
  editTask,
  darkMode,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    if (newText.trim()) {
      editTask(task.id, newText);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      layout
      className={`flex justify-between items-center rounded-xl p-3 mb-2 transition ${
        darkMode
          ? "bg-gray-700/70"
          : "bg-white/30 backdrop-blur-md"
      } ${task.completed ? "opacity-70" : ""}`}
    >
      <div className="flex items-center gap-2 flex-1">
        <div
          onClick={() => toggleComplete(task.id)}
          className="cursor-pointer flex-shrink-0"
        >
          {task.completed ? (
            <CheckCircle className="text-green-400" />
          ) : (
            <Circle className="text-gray-300" />
          )}
        </div>

        {isEditing ? (
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className={`flex-1 rounded px-2 py-1 text-sm ${
              darkMode
                ? "bg-gray-600 text-white focus:ring-2 focus:ring-purple-400"
                : "bg-white text-gray-800 focus:ring-2 focus:ring-purple-400"
            }`}
          />
        ) : (
          <span
            className={`flex-1 ${
              task.completed
                ? "line-through text-gray-400"
                : darkMode
                ? "text-gray-100"
                : "text-white"
            }`}
          >
            {task.text}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="text-green-400 hover:text-green-600"
          >
            <Save size={18} />
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-400 hover:text-blue-600"
          >
            <Edit3 size={18} />
          </button>
        )}
        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-400 hover:text-red-600"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
}
