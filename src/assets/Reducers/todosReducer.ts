import type { tasksType } from "../../types/tasks";
export type TodosState = tasksType[];

export const ADD_TASKS = "ADD_TASKS" as const;
export const TOGGLE_TASKS = "TOGGLE_TASKS" as const;
export const REMOVE_TASKS = "REMOVE_TASKS" as const;

interface AddTasksAction {
    type: typeof ADD_TASKS;
    payload: string;
}

interface ToggleTasksAction {
    type: typeof TOGGLE_TASKS;
    payload: number;
}

interface RemoveTasksAction {
    type: typeof REMOVE_TASKS;
    payload: number;
}

export type TodosAction = AddTasksAction | ToggleTasksAction | RemoveTasksAction;

export const initialState: TodosState = [];

export function todosReducer(state: TodosState, action: TodosAction): TodosState {
    switch (action.type) {
        case ADD_TASKS:
            return [...state, { id: Date.now(), title: action.payload, completed: false }];
        case TOGGLE_TASKS:
            return state.map(task =>
                task.id === action.payload ? { ...task, completed: !task.completed } : task
            );
        case REMOVE_TASKS:
            return state.filter(task => task.id !== action.payload);
        default:
            return state;
    }
}
