<!--
  Sync Impact Report
  Version change: (none) → 1.0.0
  Principles added (all new):
    - I. Code Quality
    - II. Testing Standards
    - III. User Experience Consistency
    - IV. Performance Requirements
    - V. Excellence & Simplicity
  Added sections:
    - Additional Constraints: Security & Technology Stack
    - Development Workflow: Quality Gates
    - Governance (with amendment procedure and versioning policy)
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/tasks-template.md → ✅ updated (testing tasks now mandatory)
    - .specify/templates/plan-template.md → ⚠ pending (constitution check gate is already generic — no change needed)
    - .specify/templates/spec-template.md → ⚠ pending (already aligned — no change needed)
  Follow-up TODOs: None
-->

# LTI - Talent Tracking System Constitution

## Core Principles

### I. Code Quality

Code quality is non-negotiable. Every contribution MUST preserve or improve the maintainability and correctness of the codebase.

- TypeScript strict mode MUST be enabled across both frontend and backend
- SOLID and DRY principles MUST be followed; domain logic MUST NOT leak into controllers
- DDD layered architecture (domain → application → presentation → infrastructure) MUST be respected in the backend
- ESLint and Prettier MUST pass before any commit
- Business logic MUST NOT depend on framework infrastructure directly (Dependency Inversion)
- `any` types MUST NOT be used without explicit, documented justification
- All public functions MUST have fully typed signatures (parameters and return type)

### II. Testing Standards

Tests are first-class deliverables, not afterthoughts. Every feature and fix MUST include corresponding tests.

- Backend: Jest with ts-jest — unit tests for services, integration tests for controllers
- Frontend: Jest with React Testing Library — component tests for all new and edited components
- When creating or editing a source file, a corresponding test file MUST be added or updated
- Test files MUST follow the naming convention `*.test.ts` (backend) or `*.test.tsx` (frontend)
- Each test suite MUST cover: happy path, error/edge cases, and validation failures
- External dependencies (Prisma, HTTP) MUST be mocked — tests MUST NOT hit real databases or APIs
- Tests MUST be independently runnable via `npm test` in each package
- A PR MUST NOT merge if any test in the affected package fails

### III. User Experience Consistency

Users expect a cohesive, predictable, and accessible interface across the entire application.

- All UI MUST use react-bootstrap components consistent with the project's Bootstrap 5 theme
- Error states MUST be surfaced to users with actionable messages — never silently swallowed
- Loading states (spinners, skeleton placeholders) MUST be displayed during all async operations
- Empty states MUST render helpful messaging, not blank screens or broken layouts
- All views MUST be responsive and functional on viewports ≥ 320px
- Form validation errors MUST appear inline, adjacent to the relevant field
- Navigation MUST remain consistent across routes (header/footer layout preserved)
- Semantic HTML and aria attributes MUST be used to support assistive technologies

### IV. Performance Requirements

The system MUST meet performance targets to deliver a responsive user experience.

- API endpoints SHOULD respond within 200ms (p95) for read operations and 500ms (p95) for write operations
- Database queries MUST use Prisma `select`/`include` to fetch only required fields — MUST NOT over-fetch entire rows
- N+1 query patterns MUST be eliminated; use Prisma `include` or batched queries
- Frontend bundles MUST NOT contain unused imports or unnecessarily large libraries
- Production builds MUST use `react-scripts build` with all default optimizations enabled
- File uploads MUST be validated for type and size before processing
- Bundle size SHOULD be monitored for regressions

### V. Excellence & Simplicity

Simplicity is the ultimate sophistication. Every contribution MUST justify its complexity.

- YAGNI: implement only what is needed now, not speculative future requirements
- Code MUST NOT be duplicated (DRY); extract shared logic into reusable modules
- Each function MUST have a single responsibility (Single Responsibility Principle)
- Names MUST reveal intent — avoid abbreviations, single-letter variables (except loop indices), and cryptic names
- Dead code MUST be removed, never left commented out
- The Boy Scout Rule applies: leave the codebase cleaner than you found it
- When a simpler solution satisfies the requirements, it MUST be chosen over a complex one

## Additional Constraints: Security & Technology Stack

- **Runtime**: Node.js + Express 4 + TypeScript 4.9 (backend), React 18 + TypeScript (frontend)
- **Database**: PostgreSQL accessed exclusively via Prisma ORM — raw SQL queries are prohibited
- **CORS**: MUST be restricted to known origins (localhost:3000 in development, configured domains in production)
- **Input validation**: MUST occur before business logic execution, using the patterns in `application/validator.ts`
- **Secrets**: MUST NOT be committed — use `.env` files for all environment-specific configuration
- **File uploads**: MUST be validated for allowed MIME types and maximum file size
- **Authentication/authorization**: MUST be implemented before any production deployment
- **API contracts**: MUST be documented in `endpoints.md` or `api-spec.yaml`

## Development Workflow: Quality Gates

- Every PR MUST pass linting (ESLint), type checking (tsc), and the full test suite (`npm test`) before merging
- New features MUST include both source and test changes in the same PR
- The Constitution Check in `plan.md` MUST be verified before Phase 0 research begins and re-checked after Phase 1 design completes
- Branch names MUST follow the `###-feature-name` convention
- Commit messages MUST use imperative mood and describe the rationale (why), not just the mechanics (what)
- Code review MUST explicitly verify compliance with all five Core Principles
- If the Constitution Check reveals violations, the Complexity Tracking section in `plan.md` MUST be populated with justifications

## Governance

This constitution is the authoritative governance document for the LTI project. It supersedes all informal conventions and ad-hoc practices.

- **Amendments**: Proposed changes MUST be documented with rationale, reviewed by at least one other contributor, and accompanied by a migration plan when applicable
- **Versioning**: This document follows MAJOR.MINOR.PATCH semantic versioning
  - MAJOR: backward-incompatible governance changes or principle removal/redefinition
  - MINOR: new principle added or materially expanded guidance
  - PATCH: clarifications, wording refinements, non-semantic corrections
- **Compliance review**: Every PR and code review MUST verify adherence to this constitution; the reviewer is responsible for flagging violations
- **Review cadence**: Principles SHOULD be reviewed annually for continued relevance and updated as needed

**Version**: 1.0.0 | **Ratified**: 2026-06-15 | **Last Amended**: 2026-06-15
