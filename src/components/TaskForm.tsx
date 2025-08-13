import { useTodosContext } from "../assets/TodosContext";
import { useState } from "react";

export default function TaskForm() {
  const [taskTitle, setTaskTitle] = useState<string>("");
  const { addTask } = useTodosContext();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle.trim()) {
      addTask(taskTitle);
      setTaskTitle("");
    }
  };
  return (
    <form className="flex mb-4">
      <input
        type="text"
        placeholder="Enter a task..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        className="flex-1 border border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
      />
      <button
        onClick={handleSubmit}
        type="button"
        className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 transition cursor-pointer"
      >
        Add
      </button>
    </form>
  );
}
