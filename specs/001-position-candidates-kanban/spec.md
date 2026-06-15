# Feature Specification: Position Candidates Kanban Board

**Feature Branch**: `001-position-candidates-kanban`

**Created**: 2026-06-15

**Status**: Draft

**Input**: User description: "Create a Kanban-style candidate management screen for a specific position"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Kanban Board for a Position (Priority: P1)

As a recruiter, I want to open a page for a specific position and see all candidates organized by their current interview stage, so I can quickly understand the pipeline status at a glance.

**Why this priority**: This is the core functionality — without the board view, there is no feature at all. Delivers immediate value by giving recruiters a visual overview of where each candidate stands.

**Independent Test**: Can be fully tested by navigating to `/positions/1` and verifying the position title is displayed, the correct number of stage columns are rendered, and each candidate card shows the candidate's full name and average score in the appropriate column.

**Acceptance Scenarios**:

1. **Given** I am on the positions list page, **When** I click on a position card, **Then** I am taken to `/positions/:id` showing the Kanban board for that position
2. **Given** I am on the Kanban board for a position with 4 interview stages, **When** the page loads, **Then** I see 4 columns, each labeled with the stage name, arranged horizontally
3. **Given** there are 3 candidates in the "Initial Screening" stage and 2 in "Technical Interview", **When** the board renders, **Then** each candidate card displays their full name and average score, and cards are placed in the column matching their current stage

---

### User Story 2 - Update Candidate Stage via Drag and Drop (Priority: P2)

As a recruiter, I want to drag a candidate card from one stage column to another, so I can update their progress through the recruitment pipeline without manually editing a form.

**Why this priority**: This is the key interaction that makes the Kanban interface useful. Without it, the board would be read-only, and recruiters would need to use a different flow to advance candidates.

**Independent Test**: Can be fully tested by dragging a candidate card from the "Initial Screening" column to the "Technical Interview" column and verifying the candidate appears in the new column with the stage updated.

**Acceptance Scenarios**:

1. **Given** a candidate card in "Initial Screening", **When** I drag and drop it onto the "Technical Interview" column, **Then** the card moves to the new column and the candidate's stage is persisted
2. **Given** a drag operation fails due to a network error, **When** the server responds with an error, **Then** the card snaps back to its original column and an error message is displayed
3. **Given** I start dragging a card, **When** I release it outside any valid column, **Then** the card returns to its original position

---

### User Story 3 - Navigate Back to Positions List (Priority: P3)

As a recruiter, I want to return to the positions list easily, so I can switch between reviewing different positions.

**Why this priority**: Essential for navigation flow but the board is still usable without it (user can use browser back). Enhances the overall experience.

**Independent Test**: Can be fully tested by clicking the back arrow and confirming the positions list page loads.

**Acceptance Scenarios**:

1. **Given** I am viewing the Kanban board for a position, **When** I click the back arrow to the left of the title, **Then** I am returned to the positions list page (`/positions`)

---

### Edge Cases

- What happens when a position has no candidates? The board should display empty columns with a message indicating no candidates in that stage.
- What happens when the interview flow has no stages defined? The board should show a meaningful message that the recruitment process has not been configured.
- What happens when two candidates have the same average score? Both should render correctly with no overlap.
- What happens when a candidate has no interviews yet (no average score)? The card should display "N/A" or a dash for the score.
- What happens on very narrow viewports (320px)? Columns should stack vertically or scroll horizontally to remain usable.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the position title at the top of the Kanban board screen
- **FR-002**: System MUST render a back arrow to the left of the position title that navigates to the positions list
- **FR-003**: System MUST display one column for each interview stage in the position's interview flow, ordered by the stage's order index
- **FR-004**: Each column MUST show the stage name as its header
- **FR-005**: Each candidate card MUST display the candidate's full name and their average interview score (or "N/A" if no interviews exist)
- **FR-006**: Candidate cards MUST be placed in the column corresponding to their current interview stage
- **FR-007**: Users MUST be able to drag a candidate card from any column and drop it onto any other column — forward or backward — to move the candidate to a different stage, with no restrictions on direction or skipping stages
- **FR-008**: Drag-and-drop MUST use optimistic updates — the card moves to the target column immediately upon drop; the server call to persist the new stage happens in the background. If the server call fails, the card MUST revert to its original column
- **FR-009**: If a drag-and-drop operation fails, the card MUST return to its original column and an error message MUST be displayed
- **FR-010**: The board MUST be usable on viewports as narrow as 320px — columns may scroll horizontally or stack vertically depending on available space

### Key Entities *(include if feature involves data)*

- **Position**: The job role being recruited for. Has a title and an associated interview flow defining the stages.
- **InterviewFlow**: The sequence of stages that a candidate progresses through for a given position. Contains ordered InterviewSteps.
- **InterviewStep**: A single stage in the recruitment process (e.g. "Initial Screening", "Technical Interview"). Has a name and order index.
- **Candidate**: An applicant for a position. Identified by full name and tracked through the pipeline.
- **Application**: The link between a Candidate and a Position. Tracks the candidate's current interview step/stage within that position's flow.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Recruiters can view all candidates for a position organized by stage within 2 seconds of page load
- **SC-002**: Drag-and-drop stage updates complete and reflect on screen within 1 second of drop
- **SC-003**: The board renders correctly on viewports from 320px to 1920px wide without layout breakage
- **SC-004**: A recruiter can complete a stage update (find candidate + drag to new column) in under 5 seconds
- **SC-005**: Error scenarios (network failure, invalid stage transition) show a clear message and restore the card to its original column within 2 seconds

## Clarifications

### Session 2026-06-15

- Q: Can recruiters drag candidates to any stage, or are there restrictions on direction (forward only, adjacent only)? → A: Any direction, any stage — full freedom to move forward or backward to any stage in the interview flow
- Q: Should a keyboard-accessible alternative to drag-and-drop be provided for stage updates? → A: No, drag-and-drop only for now; accessibility gap is accepted for this iteration
- Q: Should stage updates use optimistic or pessimistic rendering? → A: Optimistic — card moves immediately on drop; reverts to original position if server call fails

## Assumptions

- The existing `GET /position/:id/interviewflow` endpoint returns the position name and all interview steps ordered correctly
- The existing `GET /position/:id/candidates` endpoint returns all candidates with their current interview step name and average score
- The existing `PUT /candidates/:id` endpoint accepts `applicationId` and `currentInterviewStep` to update a candidate's stage
- Recruiters are the primary users of this screen; no candidate-facing access is required
- The URL scheme `/positions/:id` follows the existing routing convention
- Drag-and-drop will be implemented using a well-known library (the implementation approach is out of scope for this spec)
