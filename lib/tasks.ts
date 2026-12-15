export interface Task {
  id: string;
  /** Sequential number shown to the user ("Task no 3"). Never reused. */
  number: number;
  text: string;
  createdAt: number;
  /** Completion timestamp, or null while the task is still open. */
  doneAt: number | null;
}

export interface TasksState {
  tasks: Task[];
  nextNumber: number;
}

export type TasksAction =
  | { type: "add"; text: string; now: number }
  | { type: "toggle"; id: string; now: number }
  | { type: "delete"; id: string };

export const initialTasksState: TasksState = { tasks: [], nextNumber: 1 };

export function tasksReducer(state: TasksState, action: TasksAction): TasksState {
  switch (action.type) {
    case "add": {
      const text = action.text.trim();
      if (!text) return state;
      const task: Task = {
        id: `${action.now}-${state.nextNumber}`,
        number: state.nextNumber,
        text,
        createdAt: action.now,
        doneAt: null,
      };
      return { tasks: [...state.tasks, task], nextNumber: state.nextNumber + 1 };
    }
    case "toggle": {
      let changed = false;
      const tasks = state.tasks.map((task) => {
        if (task.id !== action.id) return task;
        changed = true;
        return { ...task, doneAt: task.doneAt === null ? action.now : null };
      });
      return changed ? { ...state, tasks } : state;
    }
    case "delete": {
      const tasks = state.tasks.filter((task) => task.id !== action.id);
      return tasks.length === state.tasks.length ? state : { ...state, tasks };
    }
  }
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString();
}
