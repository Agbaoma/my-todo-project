"use client";
import { AnimatePresence } from "framer-motion";
import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  toggleComplete,
  deleteTask,
  editTask,
  darkMode,
}) {
  return (
    <div className="mt-4 max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
      <AnimatePresence>
        {tasks.length === 0 ? (
          <p className="text-center py-6 opacity-70">No tasks yet ✨</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleComplete={toggleComplete}
              deleteTask={deleteTask}
              editTask={editTask}
              darkMode={darkMode}
            />
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
