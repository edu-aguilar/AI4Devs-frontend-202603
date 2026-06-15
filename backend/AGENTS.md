# Backend — AGENTS.md

REST API built with Express + TypeScript + Prisma + PostgreSQL for the recruitment platform.

## Setup commands

- Install deps: `npm install`
- Start dev server: `npm run dev` (hot-reload on port 3010)
- Build: `npm run build` (TypeScript → `dist/`)
- Run tests: `npm test` (Jest with ts-jest)
- Run migrations: `npx prisma migrate dev`
- Generate Prisma Client: `npm run prisma:generate`
- Seed database: `ts-node prisma/seed.ts`

## Stack

- Node.js + Express 4 + TypeScript 4.9
- Prisma 5 ORM + PostgreSQL
- Jest + ts-jest for testing
- ESLint + Prettier (singleQuote, trailingComma)

## Architecture

Domain-Driven Design layout:
- `domain/models/` — Entities with persistence logic
- `application/services/` — Business logic layer
- `presentation/controllers/` — Express request handlers

## Code style

- Single quotes, trailing commas everywhere
- TypeScript strict mode enabled
- PascalCase for models, camelCase for services/controllers
- Error responses use `{ error: "..." }` or `{ message: "...", error: "..." }`
- Server runs on port 3010, CORS restricted to `http://localhost:3000`

## API endpoints

See [endpoints.md](./endpoints.md) for the complete contract documentation (input parameters, response models, status codes).

## Database

- PostgreSQL with Prisma ORM
- 10 tables: Candidate, Education, WorkExperience, Resume, Company, Employee, Position, Application, Interview, InterviewFlow, InterviewStep, InterviewType
- Migrations in `prisma/migrations/`
- Data model documented in `ModeloDatos.md`

## Important notes

- **No authentication** on any endpoint
- Input validation is manual in `src/application/validator.ts` (no validation library)
- `api-spec.yaml` is outdated — does not cover all endpoints
- File uploads are stored in `../uploads/` (outside the backend directory)
- DDD best practices manifesto in `ManifestoBuenasPracticas.md`
