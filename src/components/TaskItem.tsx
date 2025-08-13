import type { tasksType } from "../types/tasks";
import { useTodosContext } from "../assets/TodosContext";

type TaskItemProps = {
  task: tasksType;
};

export default function TaskItem({ task }: TaskItemProps) {

  const { toggleTask, removeTask } = useTodosContext();


  return (
    <div
      className={`flex justify-between items-center p-3 border rounded mb-2 transition ${task.completed ? "bg-green-100" : "bg-white"
        }`}
    >
      <span
        className={`flex-1 ${task.completed ? "line-through text-gray-500" : ""
          }`}
      >
        {task.title}
      </span>
      <div className="flex gap-2">
        {!task.completed ? (
          <span onClick={() => toggleTask(task.id)} className="text-green-500 cursor-pointer">✔</span>
        ) : (
          <span onClick={() => toggleTask(task.id)} className="text-red-700 cursor-pointer">✖</span>
        )}
        <button onClick={() => removeTask(task.id)} className="text-red-500 hover:text-red-700 cursor-pointer">
          🗑
        </button>
      </div>
    </div>
  );
}
