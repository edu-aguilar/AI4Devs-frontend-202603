# Frontend — AGENTS.md

React application (CRA) for the recruitment platform, part of the AI4Devs monorepo.

## Setup commands

- Install deps: `npm install`
- Start dev server: `npm start` (port 3000)
- Build for production: `npm run build` (outputs to `build/`)
- Run tests: `npm test` (Jest + React Testing Library — no tests written yet)

## Stack

- React 18, React Router v6, react-bootstrap 2.x, Bootstrap 5
- TypeScript (`.tsx`) and JavaScript (`.js`) — migration to TS in progress
- CRA via react-scripts 5
- No global state management

## Code style

- Semicolons required
- Single quotes (double quotes only in JSX)
- Functional components with hooks, `export default`
- `className` in JSX (not `class`)
- 2-space indentation

## Routes

| Path             | Component          |
|------------------|--------------------|
| `/`              | RecruiterDashboard |
| `/add-candidate` | AddCandidateForm   |
| `/positions`     | Positions          |

## API

The backend runs at `http://localhost:3010`. Use native `fetch()`.

## Important notes

- **Do not edit `App.tsx`** — The active component is `App.js`. `App.tsx` is leftover CRA boilerplate.
- `candidateService.js` imports `axios` but **it is not in package.json**. Do not use it.
- No test files exist yet. Add them when creating or editing components.
- No `REACT_APP_*` env vars are defined yet; the API URL is hardcoded.
