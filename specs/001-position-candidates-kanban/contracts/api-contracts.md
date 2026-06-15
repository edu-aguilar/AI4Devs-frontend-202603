# API Contracts — Position Candidates Kanban Board

## GET /position/:id/interviewflow

Fetch the interview flow (stages) for a position.

**Path params**: `id` (integer, required)

**Response 200**:
```json
{
  "interviewFlow": {
    "positionName": "Senior Full-Stack Engineer",
    "interviewFlow": {
      "id": 1,
      "description": "Standard development interview process",
      "interviewSteps": [
        { "id": 1, "interviewFlowId": 1, "interviewTypeId": 1, "name": "Initial Screening", "orderIndex": 1 },
        { "id": 2, "interviewFlowId": 1, "interviewTypeId": 2, "name": "Technical Interview", "orderIndex": 2 }
      ]
    }
  }
}
```

**Error responses**:
| Code | Body |
|------|------|
| 404 | `{ "message": "Position not found", "error": "Position not found" }` |
| 500 | `{ "message": "Server error", "error": "..." }` |

---

## GET /position/:id/candidates

Fetch all candidates who applied to a specific position.

**Path params**: `id` (integer, required)

**Response 200**:
```json
[
  {
    "fullName": "John Doe",
    "currentInterviewStep": "Technical Interview",
    "averageScore": 4.0,
    "id": 1,
    "applicationId": 1
  }
]
```

**Error responses**:
| Code | Body |
|------|------|
| 500 | `{ "message": "Error retrieving candidates", "error": "..." }` |

---

## PUT /candidates/:id

Update a candidate's current interview step for a specific application. Used to persist drag-and-drop stage changes.

**Path params**: `id` (integer, required — candidate ID)

**Request body**:
```json
{
  "applicationId": 1,
  "currentInterviewStep": 2
}
```

**Response 200**:
```json
{
  "message": "Candidate stage updated successfully",
  "data": {
    "id": 1,
    "positionId": 1,
    "candidateId": 1,
    "currentInterviewStep": 2,
    "applicationDate": "2024-05-28T00:00:00.000Z",
    "notes": null
  }
}
```

**Error responses**:
| Code | Body |
|------|------|
| 400 | `{ "error": "Invalid position ID format" }` |
| 404 | `{ "message": "Application not found", "error": "..." }` |
| 500 | `{ "message": "Error updating candidate stage", "error": "..." }` |
