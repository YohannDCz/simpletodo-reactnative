import { useCallback, useReducer } from "react";

import { initialTasksState, tasksReducer } from "@/lib/tasks";

export function useTasks() {
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState);

  const addTask = useCallback(
    (text: string) => dispatch({ type: "add", text, now: Date.now() }),
    [],
  );
  const toggleTask = useCallback(
    (id: string) => dispatch({ type: "toggle", id, now: Date.now() }),
    [],
  );
  const deleteTask = useCallback(
    (id: string) => dispatch({ type: "delete", id }),
    [],
  );

  return { tasks: state.tasks, addTask, toggleTask, deleteTask };
}
