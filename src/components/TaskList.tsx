import TaskItem from "./TaskItem";
import { useTodosContext } from "../assets/TodosContext";

export default function TaskList() {

  const { tasks } = useTodosContext();

  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))
      )}
    </div>
  );
}
