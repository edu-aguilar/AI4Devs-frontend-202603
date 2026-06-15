# Implementation Plan: Position Candidates Kanban Board

**Branch**: `001-position-candidates-kanban` | **Date**: 2026-06-15 | **Spec**: specs/001-position-candidates-kanban/spec.md

**Input**: Feature specification from `specs/001-position-candidates-kanban/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Build a Kanban-style page at `/positions/:id` that displays candidates for a specific position organized by interview stage columns. Recruiters can view candidate cards (name + score), drag and drop cards between columns to update stages, and navigate back to the positions list.

## Technical Context

**Language/Version**: TypeScript 4.9 (backend + frontend), React 18 (frontend)

**Primary Dependencies**: Express 4 + Prisma 5 (backend), React Router v6 + react-bootstrap 2.x + Bootstrap 5 (frontend)

**Storage**: PostgreSQL via Prisma ORM

**Testing**: Jest + ts-jest (backend), Jest + React Testing Library (frontend)

**Target Platform**: Web browser — desktop and mobile (320px minimum)

**Project Type**: Web application (frontend + backend)

**Performance Goals**: Page load within 2s, drag-and-drop update within 1s, responsive from 320px to 1920px

**Constraints**: Must use existing API endpoints (`GET /position/:id/candidates`, `GET /position/:id/interviewflow`, `PUT /candidates/:id`); no authentication layer exists; mobile-first responsive layout

**Scale/Scope**: Single position view; tens of candidates per position; 3-8 interview stages typical

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**I. Code Quality** — ✅ PASS
- TypeScript strict mode already enabled in both projects
- DDD layers already established in backend (models → services → controllers)
- New components will follow existing patterns and conventions

**II. Testing Standards** — ✅ PASS
- Backend: tests required for any new or modified API logic
- Frontend: component tests required for all new components (KanbanBoard, CandidateCard)
- Test files must follow `*.test.ts` / `*.test.tsx` naming

**III. User Experience Consistency** — ✅ PASS
- Mobile-first requirement aligns with constitution (≥320px support)
- Loading/error/empty states required by constitution
- React-bootstrap components must be used per spec
- Note: accessibility gap accepted for drag-and-drop (documented in clarifications)

**IV. Performance Requirements** — ✅ PASS
- Existing API endpoints expected to meet <200ms p95 for reads
- Prisma select/include to prevent over-fetching
- N+1 prevention already handled in existing service layer
- Bundle optimization via react-scripts build

**V. Excellence & Simplicity** — ✅ PASS
- No unnecessary abstractions introduced
- Reuses existing API endpoints, routes, and data models
- Drag-and-drop library choice deferred to implementation (YAGNI on custom DnD)

**Violations**: None — no Complexity Tracking required.

## Project Structure

### Documentation (this feature)

```text
specs/001-position-candidates-kanban/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── spec.md              # Feature specification
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── application/services/
│   │   └── positionService.ts       # Existing: getCandidatesByPositionService, getInterviewFlowByPositionService
│   ├── presentation/controllers/
│   │   └── positionController.ts     # Existing: getCandidatesByPosition, getInterviewFlowByPosition
│   └── routes/
│       └── positionRoutes.ts         # Existing: /:id/candidates, /:id/interviewflow
└── tests/                            # Existing test location

frontend/
├── src/
│   ├── components/
│   │   ├── PositionKanbanBoard.js    # NEW: Main Kanban board page component
│   │   ├── KanbanColumn.js           # NEW: Single stage column with card list
│   │   └── CandidateCard.js          # NEW: Draggable candidate card
│   ├── services/
│   │   └── candidateService.js       # Existing: fetch-based API calls
│   └── App.js                        # UPDATE: Add route /positions/:id
└── src/components/__tests__/         # NEW: Component tests location
```

**Structure Decision**: Web application with separate frontend and backend directories. New frontend components follow the existing pattern in `frontend/src/components/`. No new backend endpoints needed — existing `GET /position/:id/candidates`, `GET /position/:id/interviewflow`, and `PUT /candidates/:id` cover all data requirements.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. Complexity Tracking not applicable.
