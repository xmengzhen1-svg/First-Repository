export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}

export interface CreateTaskInput {
  title: string;
}

export interface UpdateTaskInput {
  title?: string;
  done?: boolean;
}

/**
 * Simple in-memory task store. State is intentionally ephemeral so the demo
 * environment stays dependency-free (no database required to run end-to-end).
 */
export class TaskStore {
  private tasks = new Map<string, Task>();
  private counter = 0;

  constructor(seed: string[] = []) {
    for (const title of seed) {
      this.create({ title });
    }
  }

  list(): Task[] {
    return [...this.tasks.values()].sort((a, b) => a.createdAt - b.createdAt);
  }

  get(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  create({ title }: CreateTaskInput): Task {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error("Task title must not be empty");
    }
    this.counter += 1;
    const task: Task = {
      id: `t${this.counter}`,
      title: trimmed,
      done: false,
      createdAt: Date.now() + this.counter,
    };
    this.tasks.set(task.id, task);
    return task;
  }

  update(id: string, patch: UpdateTaskInput): Task | undefined {
    const existing = this.tasks.get(id);
    if (!existing) {
      return undefined;
    }
    if (patch.title !== undefined) {
      const trimmed = patch.title.trim();
      if (!trimmed) {
        throw new Error("Task title must not be empty");
      }
      existing.title = trimmed;
    }
    if (patch.done !== undefined) {
      existing.done = patch.done;
    }
    this.tasks.set(id, existing);
    return existing;
  }

  remove(id: string): boolean {
    return this.tasks.delete(id);
  }
}
