import { useEffect, useMemo, useState } from "react";
import { api, type Task } from "./api.js";

export function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .listTasks()
      .then(setTasks)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const remaining = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  async function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    setError(null);
    try {
      const created = await api.createTask(value);
      setTasks((prev) => [...prev, created]);
      setTitle("");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function toggle(task: Task) {
    setError(null);
    try {
      const updated = await api.updateTask(task.id, { done: !task.done });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function remove(task: Task) {
    setError(null);
    try {
      await api.deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="app">
      <section className="card">
        <header className="card__header">
          <h1>Task Board</h1>
          <p className="subtitle">
            {loading
              ? "Loading tasks…"
              : `${remaining} of ${tasks.length} task${tasks.length === 1 ? "" : "s"} remaining`}
          </p>
        </header>

        <form className="composer" onSubmit={handleAdd}>
          <input
            className="composer__input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            aria-label="New task title"
          />
          <button className="composer__button" type="submit">
            Add
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul className="tasks">
          {tasks.map((task) => (
            <li key={task.id} className={`task ${task.done ? "task--done" : ""}`}>
              <label className="task__label">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggle(task)}
                />
                <span className="task__title">{task.title}</span>
              </label>
              <button
                className="task__delete"
                type="button"
                onClick={() => remove(task)}
                aria-label={`Delete ${task.title}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {!loading && tasks.length === 0 && (
          <p className="empty">No tasks yet — add your first one above.</p>
        )}
      </section>
    </main>
  );
}
