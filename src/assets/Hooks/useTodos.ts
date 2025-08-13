import { useReducer, useEffect } from "react";
import {
    todosReducer,
    initialState,
    ADD_TASKS,
    TOGGLE_TASKS,
    REMOVE_TASKS,
} from "../Reducers/todosReducer";
import type { tasksType } from "../../types/tasks";

const STORAGE_KEY = "tasks";

export function useTodos() {
    

    const loadInitialState = (): tasksType[] => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : initialState;
        } catch (error) {
            console.error("Error loading Tasks from localStorage:", error);
            return initialState;
        }
    };

    const [tasks, dispatch] = useReducer(todosReducer, initialState, loadInitialState);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);


    const addTask = (title: string) => {
        dispatch({ type: ADD_TASKS, payload: title });
    };

    const toggleTask = (id: number) => {
        dispatch({ type: TOGGLE_TASKS, payload: id });
    };

    const removeTask = (id: number) => {
        dispatch({ type: REMOVE_TASKS, payload: id });
    };

    return { tasks, addTask, toggleTask, removeTask };
}
