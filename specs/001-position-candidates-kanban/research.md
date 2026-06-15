# Research: Position Candidates Kanban Board

## API Endpoints

All decisions confirmed by inspecting the existing backend code and `endpoints.md`.

### `GET /position/:id/interviewflow`

- **Decision**: Use as-is to fetch position name and interview stages
- **Response shape**: `{ interviewFlow: { positionName, interviewFlow: { id, description, interviewSteps: [{ id, name, orderIndex }] } } }`
- **Stages ordering**: Use `orderIndex` field to sort columns
- **Error handling**: 404 when position not found

### `GET /position/:id/candidates`

- **Decision**: Use as-is to fetch all candidates for a position
- **Response shape**: `[{ fullName, currentInterviewStep, averageScore, id, applicationId }]`
- **Stage matching**: Match `currentInterviewStep` (string name) against interview step `name` to place cards in the correct column
- **Error handling**: 500 on server error

### `PUT /candidates/:id`

- **Decision**: Use as-is to persist stage changes after drag-and-drop
- **Request body**: `{ applicationId, currentInterviewStep }` (both required)
- **Optimistic update**: Call this endpoint after moving the card; revert card position on failure
- **Error handling**: 400 (validation), 404 (application not found)

## Drag-and-Drop Library

- **Decision**: Use a lightweight DnD library (e.g., `react-dnd`, `@dnd-kit/core`)
- **Rationale**: Building custom drag-and-drop with touch support for mobile is complex and error-prone
- **Alternatives considered**: Native HTML5 Drag and Drop (limited mobile support), custom touch events (high maintenance)
- **`@dnd-kit/core` recommended**: Modern, accessible, touch-friendly, React-first, smaller bundle

## Mobile-First Layout Strategy

- **Decision**: Columns scroll horizontally on mobile (<768px), display as a grid on desktop (≥768px)
- **Rationale**: Horizontal scroll preserves the Kanban column metaphor on small screens; grid layout uses space efficiently on larger screens
- **Implementation**: CSS flexbox with `overflow-x: auto` on mobile, wrapping grid on desktop using Bootstrap's responsive grid or custom media queries

## Optmistic Update Pattern

- **Decision**: Move card immediately, fire PUT request in background, revert on error
- **Rationale**: Per clarification Q3 — optimizes perceived performance
- **Error UX**: Show a toast/alert with error message; card snaps back to original column
