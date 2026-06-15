---

description: "Task list for Position Candidates Kanban Board feature implementation"

---

# Tasks: Position Candidates Kanban Board

**Input**: Design documents from `specs/001-position-candidates-kanban/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are MANDATORY — the constitution's Testing Standards principle requires tests for every new and edited source file.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

_No setup tasks required — both frontend and backend projects are already initialized with existing dependencies._

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T001 Install `@dnd-kit/core` and `@dnd-kit/sortable` in `frontend/` via `npm install @dnd-kit/core @dnd-kit/sortable`
- [x] T002 [P] Add `/positions/:id` route in `frontend/src/App.js` pointing to `PositionKanbanBoard` component
- [x] T003 [P] Add API fetch functions in `frontend/src/services/candidateService.js` for `GET /position/:id/candidates`, `GET /position/:id/interviewflow`, and `PUT /candidates/:id`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Kanban Board for a Position (Priority: P1) 🎯 MVP

**Goal**: Recruiters can navigate to `/positions/:id` and see a read-only Kanban board with candidate cards organized by interview stage columns.

**Independent Test**: Navigate to `/positions/1` and verify the position title appears at the top, columns match the interview stages, and each candidate card displays the candidate's full name and average score in the correct column.

### Tests for User Story 1 (MANDATORY — constitution Principle II) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T004 [P] [US1] Create PositionKanbanBoard component test in `frontend/src/components/__tests__/PositionKanbanBoard.test.js` covering render, data fetching, loading state, and error state
- [x] T005 [P] [US1] Create KanbanColumn component test in `frontend/src/components/__tests__/KanbanColumn.test.js` covering rendering with candidates and empty state
- [x] T006 [P] [US1] Create CandidateCard component test in `frontend/src/components/__tests__/CandidateCard.test.js` covering full name display, average score rendering, and N/A score fallback

### Implementation for User Story 1

- [x] T007 [P] [US1] Create `PositionKanbanBoard.js` component in `frontend/src/components/PositionKanbanBoard.js` — fetches position data + candidates, renders header with title + back arrow, and column layout
- [x] T008 [P] [US1] Create `KanbanColumn.js` component in `frontend/src/components/KanbanColumn.js` — renders a stage column with header name and list of candidate cards
- [x] T009 [US1] Create `CandidateCard.js` component in `frontend/src/components/CandidateCard.js` — displays candidate full name and average score (or "N/A")
- [x] T010 [US1] Wire data fetching and state management in `PositionKanbanBoard.js` using native `fetch()` — fetch interview flow and candidates, group by stage, handle loading/error/empty states
- [x] T011 [US1] Add mobile-responsive styles for Kanban layout — horizontal scroll on mobile (<768px), multi-column grid on desktop — using CSS in component or appropriate stylesheet
- [x] T012 [US1] Add back arrow navigation in `PositionKanbanBoard.js` header — click navigates to `/positions` using `react-router-dom`'s `useNavigate` or `Link`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Update Candidate Stage via Drag and Drop (Priority: P2)

**Goal**: Recruiters can drag candidate cards between columns to update their current interview stage, with optimistic UI and error recovery.

**Independent Test**: Drag a candidate from one column to another, verify the card moves immediately, reload the page and confirm the change is persisted. Simulate network failure and confirm the card snaps back with an error message.

### Tests for User Story 2 (MANDATORY — constitution Principle II) ⚠️

- [x] T013 [P] [US2] Add drag-and-drop interaction tests in `frontend/src/components/__tests__/CandidateCard.test.js` covering draggable behavior
- [x] T014 [P] [US2] Add optimistic update tests in `frontend/src/components/__tests__/PositionKanbanBoard.test.js` covering successful stage update and revert on failure

### Implementation for User Story 2

- [x] T015 [US2] Wrap `PositionKanbanBoard.js` with `@dnd-kit` `DndContext` and configure sensors for mouse + touch
- [x] T016 [US2] Make `CandidateCard.js` draggable using `@dnd-kit` `useDraggable` — pass candidate data and stage info as drag data
- [x] T017 [US2] Make `KanbanColumn.js` a drop zone using `@dnd-kit` `useDroppable` — handle `onDragEnd` event and identify target stage
- [x] T018 [US2] Implement optimistic PUT call in `PositionKanbanBoard.js` — move card immediately on drop, call `PUT /candidates/:id` with `applicationId` and `currentInterviewStep`, revert card position on failure
- [x] T019 [US2] Add error toast notification in `PositionKanbanBoard.js` using `react-bootstrap` `Alert` or equivalent — display error message when PUT fails

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T020 [P] Run `quickstart.md` validation scenarios end-to-end
- [x] T021 Run `cd frontend && npx eslint src/` to verify lint passes (0 errors, pre-existing InputGroup warning only)
- [x] T022 Run `cd frontend && npm test` to verify all tests pass (14/14 passing)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: No dependencies - can start immediately. BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Depends on User Story 1 (P1) — requires board components to exist before adding DnD interaction

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Component before styling
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all tests for User Story 1 marked [P] can run in parallel
- All implementation files for User Story 1 marked [P] can run in parallel (position-related tasks before candidate-related tasks)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Create PositionKanbanBoard component test in frontend/src/components/__tests__/PositionKanbanBoard.test.js"
Task: "Create KanbanColumn component test in frontend/src/components/__tests__/KanbanColumn.test.js"
Task: "Create CandidateCard component test in frontend/src/components/__tests__/CandidateCard.test.js"

# Launch all component files for User Story 1 together:
Task: "Create PositionKanbanBoard.js component in frontend/src/components/PositionKanbanBoard.js"
Task: "Create KanbanColumn.js component in frontend/src/components/KanbanColumn.js"
Task: "Create CandidateCard.js component in frontend/src/components/CandidateCard.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 2: Foundational (install DnD library, add route, add API functions)
2. Complete Phase 3: User Story 1 (read-only Kanban board)
3. **STOP and VALIDATE**: Test User Story 1 independently via quickstart scenarios
4. Deploy/demo if ready — read-only board already delivers value

### Incremental Delivery

1. Complete Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (board + components + styling)
   - Developer B: can start after User Story 1 is stable to add DnD interaction
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
