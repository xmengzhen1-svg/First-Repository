# First-Repository

A small full-stack **Task Board** demo used to exercise the Cloud Agent development
environment end to end. It is an npm workspaces monorepo:

- `apps/server` — Express + TypeScript REST API (in-memory task store).
- `apps/web` — Vite + React + TypeScript single-page client.

## Prerequisites

- Node.js >= 20 (developed against Node 22)
- npm 10+

## Install

```bash
npm ci        # or: npm install
```

## Develop

Run both servers together:

```bash
npm run dev
```

Or individually:

```bash
npm run dev:api   # Express API on http://localhost:3001
npm run dev:web   # Vite client on http://localhost:5173
```

The web dev server proxies `/api/*` requests to the API, so open
<http://localhost:5173> and add/complete/delete tasks.

## Quality checks

```bash
npm run typecheck   # TypeScript across both workspaces
npm run lint        # ESLint (flat config)
npm run test        # Vitest unit tests for the API store
npm run build       # Production build of API + client
```

## API

| Method | Path             | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/api/health`    | Health check       |
| GET    | `/api/tasks`     | List tasks         |
| POST   | `/api/tasks`     | Create a task      |
| PATCH  | `/api/tasks/:id` | Update title/done  |
| DELETE | `/api/tasks/:id` | Delete a task      |

## Cloud Agent environment

`.cursor/environment.json` configures the Cloud Agent environment: `npm ci`
installs dependencies, and two terminals launch the API and web dev servers.
