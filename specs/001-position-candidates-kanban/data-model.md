# Data Model: Position Candidates Kanban Board

## Entities

### Position (existing)

| Field | Type | Notes |
|-------|------|-------|
| id | number | Primary key |
| title | string | Displayed as board title |

### InterviewFlow (existing)

| Field | Type | Notes |
|-------|------|-------|
| id | number | Primary key |
| description | string | Flow description |
| interviewSteps | InterviewStep[] | Ordered list of stages |

### InterviewStep (existing)

| Field | Type | Notes |
|-------|------|-------|
| id | number | Primary key |
| interviewFlowId | number | FK to InterviewFlow |
| name | string | Stage name (used as column header) |
| orderIndex | number | Determines column order |

### Candidate (existing — limited view for board)

| Field | Type | Notes |
|-------|------|-------|
| id | number | Primary key |
| fullName | string | Concatenated firstName + lastName |
| averageScore | number or null | Average of interview scores; null if no interviews |
| applicationId | number | FK to Application (links to position + current step) |
| currentInterviewStep | string | Name of the interview step the candidate is currently in |

### Application (existing — bridge entity)

| Field | Type | Notes |
|-------|------|-------|
| id | number | Primary key |
| candidateId | number | FK to Candidate |
| positionId | number | FK to Position |
| currentInterviewStep | number | FK to InterviewStep.id |
| notes | string or null | Recruiter notes |

## State Transitions

Candidates move between interview stages (InterviewStep). Moves are:
- **Any direction**: forward to later stages or backward to earlier stages
- **Any distance**: can skip intermediate stages
- **Triggered by**: drag-and-drop in the Kanban UI
- **Persisted via**: `PUT /candidates/:id` with `applicationId` and `currentInterviewStep` (the target InterviewStep.id)

## Relationships

```
Position 1──* InterviewFlow 1──* InterviewStep
Position 1──* Application *──1 Candidate
Candidate 1──* Interview (provides scores)
Application *──1 InterviewStep (current stage)
```
