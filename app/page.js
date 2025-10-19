"use client";
import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { Sun, Moon } from "lucide-react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  // 🔄 Load tasks from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
    const dark = localStorage.getItem("darkMode") === "true";
    setDarkMode(dark);
  }, []);

  // 💾 Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // 💾 Save dark mode preference
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const addTask = (task) => setTasks([...tasks, task]);

  const deleteTask = (id) =>
    setTasks(tasks.filter((task) => task.id !== id));

  const toggleComplete = (id) =>
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));

  const editTask = (id, newText) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gray-900 text-gray-100"
          : "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white"
      } flex flex-col items-center py-10 px-4`}
    >
      <div
        className={`w-full max-w-md rounded-2xl p-6 shadow-xl transition backdrop-blur-md ${
          darkMode ? "bg-gray-800/80" : "bg-white/20"
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">To-Do List</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <TaskForm addTask={addTask} darkMode={darkMode} />

        <div className="flex justify-between mt-4 mb-2 text-sm">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              className={`capitalize ${
                filter === f ? "font-bold underline" : ""
              }`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <TaskList
          tasks={filteredTasks}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          editTask={editTask}
          darkMode={darkMode}
        />
      </div>
      <footer className="text-sm mt-6 opacity-70">
        Built with ❤️ using Next.js & Tailwind
      </footer>
    </main>
  );
}
