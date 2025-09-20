# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project overview
- This repo contains two JavaScript projects:
  - backend: Node.js + Express server (CORS enabled, loads env vars via dotenv). Entrypoint: backend/index.js. Default port: 5001 (overridable via PORT).
  - frontend: React + TypeScript app built with Vite. Entrypoint: frontend/src/main.tsx → App.tsx.
- There is no top-level package.json; each app manages its own dependencies and scripts.
- No test runners are configured in either app at this time.

Common commands (run from repo root)
- Install dependencies
  - Backend: npm install --prefix backend
  - Frontend: npm install --prefix frontend

- Start development servers (use two terminals)
  - Backend (nodemon): npm run --prefix backend start
    - Change port (pwsh): $env:PORT=5002; npm run --prefix backend start
    - Or via dotenv: create backend/.env with PORT=5001
  - Frontend (Vite): npm run --prefix frontend dev

- Build and preview frontend
  - Build: npm run --prefix frontend build
  - Preview production build: npm run --prefix frontend preview

- Lint (frontend)
  - All files: npm run --prefix frontend lint
  - Single file: npm exec --prefix frontend eslint src/App.tsx

- Sanity check the backend
  - Health endpoint: GET http://localhost:5001/api/test

High-level architecture and flow
- Frontend (Vite React + TS)
  - Dev server (default http://localhost:5173) serves the React SPA.
  - Source lives under frontend/src/. main.tsx bootstraps React and renders App.tsx.
  - For API calls during local dev, call the backend directly at http://localhost:5001 (no Vite proxy is configured by default).

- Backend (Express)
  - index.js creates an Express app, enables CORS globally, and parses JSON bodies.
  - Exposes a test route: GET /api/test → { message: 'Hello from the backend!' }.
  - dotenv loads env vars; PORT controls the listen port.
  - Intended to be extended with routes for ingredients and recipes (see TODO in index.js).

Repository notes for agents
- Rules files: No CLAUDE.md, Cursor rules (.cursor/rules/ or .cursorrules), or Copilot instructions (.github/copilot-instructions.md) were found.
- README: Only a placeholder title at README.md; this file (WARP.md) contains the practical setup details.
- Indexing: If indexing large node_modules becomes noisy, add a .warpindexingignore to exclude backend/node_modules and frontend/node_modules.
