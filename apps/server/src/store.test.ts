import { describe, expect, it } from "vitest";
import { TaskStore } from "./store.js";

describe("TaskStore", () => {
  it("seeds tasks in creation order", () => {
    const store = new TaskStore(["one", "two"]);
    const tasks = store.list();
    expect(tasks.map((t) => t.title)).toEqual(["one", "two"]);
    expect(tasks.every((t) => t.done === false)).toBe(true);
  });

  it("creates a task and trims whitespace", () => {
    const store = new TaskStore();
    const task = store.create({ title: "  hello  " });
    expect(task.title).toBe("hello");
    expect(store.list()).toHaveLength(1);
  });

  it("rejects empty titles", () => {
    const store = new TaskStore();
    expect(() => store.create({ title: "   " })).toThrow(/must not be empty/);
  });

  it("toggles done state via update", () => {
    const store = new TaskStore(["task"]);
    const [task] = store.list();
    const updated = store.update(task.id, { done: true });
    expect(updated?.done).toBe(true);
  });

  it("returns undefined when updating a missing task", () => {
    const store = new TaskStore();
    expect(store.update("nope", { done: true })).toBeUndefined();
  });

  it("removes tasks", () => {
    const store = new TaskStore(["task"]);
    const [task] = store.list();
    expect(store.remove(task.id)).toBe(true);
    expect(store.list()).toHaveLength(0);
    expect(store.remove(task.id)).toBe(false);
  });
});
