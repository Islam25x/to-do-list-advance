import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useTodosContext } from "./assets/TodosContext";
import './App.css'

function App() {
  const { tasks } = useTodosContext();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">📋 To-Do List</h1>
        <TaskForm
        />
        <p className="text-gray-600 text-sm mb-4">
          Total tasks: {tasks.length}
        </p>
        <TaskList />

      </div>
    </div>
  )
}

export default App
