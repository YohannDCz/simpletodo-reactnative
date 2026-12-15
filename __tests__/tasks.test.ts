import { initialTasksState, tasksReducer, TasksState } from "@/lib/tasks";

const add = (state: TasksState, text: string, now = 1000) =>
  tasksReducer(state, { type: "add", text, now });

describe("tasksReducer", () => {
  it("adds a trimmed task with a sequential number", () => {
    const state = add(add(initialTasksState, "  Buy milk "), "Walk dog", 2000);
    expect(state.tasks.map((t) => [t.text, t.number])).toEqual([
      ["Buy milk", 1],
      ["Walk dog", 2],
    ]);
    expect(state.tasks[0]).toMatchObject({ createdAt: 1000, doneAt: null });
  });

  it("ignores empty or whitespace-only tasks", () => {
    expect(add(initialTasksState, "")).toBe(initialTasksState);
    expect(add(initialTasksState, "   ")).toBe(initialTasksState);
  });

  it("never reuses a task number after a deletion", () => {
    let state = add(add(initialTasksState, "a"), "b", 2000);
    state = tasksReducer(state, { type: "delete", id: state.tasks[1].id });
    state = add(state, "c", 3000);
    expect(state.tasks.map((t) => t.number)).toEqual([1, 3]);
  });

  it("gives tasks created in the same millisecond distinct ids", () => {
    const state = add(add(initialTasksState, "a", 5), "b", 5);
    expect(state.tasks[0].id).not.toBe(state.tasks[1].id);
  });

  it("toggles a task done and back", () => {
    let state = add(initialTasksState, "a");
    const id = state.tasks[0].id;
    state = tasksReducer(state, { type: "toggle", id, now: 4000 });
    expect(state.tasks[0].doneAt).toBe(4000);
    state = tasksReducer(state, { type: "toggle", id, now: 5000 });
    expect(state.tasks[0].doneAt).toBeNull();
  });

  it("deletes only the matching task", () => {
    let state = add(add(initialTasksState, "a"), "b", 2000);
    state = tasksReducer(state, { type: "delete", id: state.tasks[0].id });
    expect(state.tasks.map((t) => t.text)).toEqual(["b"]);
  });

  it("returns the same state for unknown ids", () => {
    const state = add(initialTasksState, "a");
    expect(tasksReducer(state, { type: "delete", id: "nope" })).toBe(state);
    expect(tasksReducer(state, { type: "toggle", id: "nope", now: 1 })).toBe(state);
  });
});
