import React, { createContext, useEffect, useContext } from "react";
import { useTodos } from "./Hooks/useTodos";
import type { TodosState } from "./Reducers/todosReducer";

interface TodosContextType {
    tasks: TodosState;
    addTask: (title: string) => void;
    toggleTask: (id: number) => void;
    removeTask: (id: number) => void;
}

const TodosContext = createContext<TodosContextType | undefined>(undefined);

export const TodosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const { tasks, addTask, toggleTask, removeTask } = useTodos();

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    return (
        <TodosContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
            {children}
        </TodosContext.Provider>
    );
};

export function useTodosContext() {
    const context = useContext(TodosContext);
    if (!context) {
        throw new Error("useTodosContext must be used within TodosProvider");
    }
    return context;
}
