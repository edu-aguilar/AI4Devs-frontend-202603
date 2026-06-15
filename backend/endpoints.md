# Backend API Endpoints

Base URL: `http://localhost:3010`

---

## GET /

Health check.

**Response `200`:**
```
Hola LTI!
```

---

## POST /candidates

Create a new candidate with education, work experience, and CV.

**Request body:**
```json
{
  "firstName": "string (required, 2-50 chars, letters/spaces)",
  "lastName": "string (required, 2-50 chars, letters/spaces)",
  "email": "string (required, email format)",
  "phone": "string (optional, Spanish format: 6|7|9 + 8 digits)",
  "address": "string (optional, max 100 chars)",
  "educations": [
    {
      "institution": "string (required, max 100)",
      "title": "string (required, max 100)",
      "startDate": "string (required, YYYY-MM-DD)",
      "endDate": "string (optional, YYYY-MM-DD)"
    }
  ],
  "workExperiences": [
    {
      "company": "string (required, max 100)",
      "position": "string (required, max 100)",
      "description": "string (optional, max 200)",
      "startDate": "string (required, YYYY-MM-DD)",
      "endDate": "string (optional, YYYY-MM-DD)"
    }
  ],
  "cv": {
    "filePath": "string (required)",
    "fileType": "string (required)"
  }
}
```

**Responses:**
| Code | Description     | Body                                                    |
|------|-----------------|---------------------------------------------------------|
| 201  | Created         | `{ id, firstName, lastName, email, phone, address }`    |
| 400  | Validation error| `{ "message": "..." }`                                  |
| 500  | Server error    | `{ "message": "An unexpected error occurred" }`         |

---

## GET /candidates/:id

Retrieve a candidate by ID with all relations.

**Path params:** `id` (integer, required)

**Response `200`:**
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "612345678",
  "address": "123 Main St",
  "educations": [
    {
      "id": 1,
      "institution": "MIT",
      "title": "CS",
      "startDate": "2015-09-01T00:00:00.000Z",
      "endDate": "2019-06-01T00:00:00.000Z",
      "candidateId": 1
    }
  ],
  "workExperiences": [
    {
      "id": 1,
      "company": "Google",
      "position": "Software Engineer",
      "description": "Worked on search",
      "startDate": "2019-07-01T00:00:00.000Z",
      "endDate": null,
      "candidateId": 1
    }
  ],
  "resumes": [
    {
      "id": 1,
      "filePath": "/path/to/cv.pdf",
      "fileType": "application/pdf",
      "uploadDate": "2024-05-28T00:00:00.000Z",
      "candidateId": 1
    }
  ],
  "applications": [
    {
      "id": 1,
      "positionId": 1,
      "candidateId": 1,
      "applicationDate": "2024-05-28T00:00:00.000Z",
      "currentInterviewStep": 1,
      "notes": null,
      "position": { "id": 1, "title": "Senior Full-Stack Engineer" },
      "interviews": [
        {
          "interviewDate": "2024-06-01T00:00:00.000Z",
          "interviewStep": { "name": "Technical Interview" },
          "notes": "Strong problem-solving skills",
          "score": 5
        }
      ]
    }
  ]
}
```

**Error responses:**
| Code | Body                                       |
|------|--------------------------------------------|
| 400  | `{ "error": "Invalid ID format" }`         |
| 404  | `{ "error": "Candidate not found" }`       |
| 500  | `{ "error": "Internal Server Error" }`     |

---

## PUT /candidates/:id

Update a candidate's current interview step for a specific application.

**Path params:** `id` (integer, required — candidate ID)

**Request body:**
```json
{
  "applicationId": 1,
  "currentInterviewStep": 2
}
```

**Responses:**
| Code | Description     | Body                                                                      |
|------|-----------------|---------------------------------------------------------------------------|
| 200  | Updated         | `{ "message": "Candidate stage updated successfully", "data": { ...application } }` |
| 400  | Validation error| `{ "error": "Invalid position ID format" }`                               |
| 404  | Not found       | `{ "message": "Application not found", "error": "..." }`                  |
| 500  | Server error    | `{ "message": "Error updating candidate stage", "error": "..." }`         |

---

## POST /upload

Upload a CV file.

**Request:** `multipart/form-data` with field `file` (binary)

**Constraints:**
- Allowed MIME types: `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- Max file size: 10 MB

**Response `200`:**
```json
{
  "filePath": "/absolute/path/to/uploads/1716883200000-resume.pdf",
  "fileType": "application/pdf"
}
```

**Error responses:**
| Code | Body                                                                    |
|------|-------------------------------------------------------------------------|
| 400  | `{ "error": "Invalid file type, only PDF and DOCX are allowed!" }`      |
| 500  | `{ "error": "..." }`                                                    |

---

## GET /positions

Retrieve all positions with key details.

**Response `200`:**
```json
[
  {
    "id": 1,
    "title": "Senior Full-Stack Engineer",
    "status": "Open",
    "location": "Remote",
    "applicationDeadline": "2024-12-31T00:00:00.000Z",
    "employmentType": "Full-time"
  }
]
```

**Error responses:**
| Code | Body                                           |
|------|------------------------------------------------|
| 500  | `{ "message": "Error retrieving positions", "error": "..." }` |

---

## GET /position/:id/candidates

Get all candidates who applied to a specific position with their interview step and average score.

**Path params:** `id` (integer, required — position ID)

**Response `200`:**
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

**Error responses:**
| Code | Body                                                            |
|------|-----------------------------------------------------------------|
| 500  | `{ "message": "Error retrieving candidates", "error": "..." }`  |

---

## GET /position/:id/interviewflow

Get the interview flow for a specific position.

**Path params:** `id` (integer, required — position ID)

**Response `200`:**
```json
{
  "interviewFlow": {
    "positionName": "Senior Full-Stack Engineer",
    "interviewFlow": {
      "id": 1,
      "description": "Standard development interview process",
      "interviewSteps": [
        {
          "id": 1,
          "interviewFlowId": 1,
          "interviewTypeId": 1,
          "name": "Initial Screening",
          "orderIndex": 1
        }
      ]
    }
  }
}
```

**Error responses:**
| Code | Body                                                                     |
|------|--------------------------------------------------------------------------|
| 404  | `{ "message": "Position not found", "error": "Position not found" }`     |
| 500  | `{ "message": "Server error", "error": "..." }`                         |
