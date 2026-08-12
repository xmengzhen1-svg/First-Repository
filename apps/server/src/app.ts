import cors from "cors";
import express, { type Express } from "express";
import { TaskStore } from "./store.js";

export function createApp(store: TaskStore = new TaskStore()): Express {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/tasks", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title : "";
    try {
      const task = store.create({ title });
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.patch("/api/tasks/:id", (req, res) => {
    const { id } = req.params;
    const patch: { title?: string; done?: boolean } = {};
    if (typeof req.body?.title === "string") patch.title = req.body.title;
    if (typeof req.body?.done === "boolean") patch.done = req.body.done;
    try {
      const updated = store.update(id, patch);
      if (!updated) {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const removed = store.remove(req.params.id);
    if (!removed) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.status(204).end();
  });

  return app;
}
