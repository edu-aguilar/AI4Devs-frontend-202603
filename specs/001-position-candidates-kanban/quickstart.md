# Quickstart: Position Candidates Kanban Board

## Prerequisites

- Backend server running on `http://localhost:3010` (`cd backend && npm run dev`)
- Frontend dev server running on `http://localhost:3000` (`cd frontend && npm start`)
- Database seeded with positions, candidates, and interview flows

## Validation Scenarios

### 1. Board loads and displays position title + stages

1. Open `http://localhost:3000/positions/1` in a browser
2. **Expected**: Page title shows the position name (e.g., "Senior Full-Stack Engineer")
3. A back arrow (`←`) is displayed to the left of the title
4. Columns are rendered — one for each interview step in the position's flow
5. Each column header shows the stage name

### 2. Candidates are displayed in the correct columns

1. With seeded data, navigate to `/positions/1`
2. **Expected**: Candidate cards appear in their respective stage columns
3. Each card shows the candidate's full name and average score (or "N/A" if no interviews yet)

### 3. Drag and drop updates candidate stage

1. Drag a candidate card from one column to another
2. **Expected**: Card moves to the new column immediately (optimistic update)
3. Refresh the page — candidate is still in the new column (persisted)

### 4. Failed drag operation reverts

1. Simulate a network failure (e.g., stop the backend server)
2. Drag a card to a different column
3. **Expected**: Card snaps back to its original column
4. An error message is displayed (toast/alert)

### 5. Mobile responsiveness

1. Open browser DevTools and resize to 375px width
2. **Expected**: Board is usable — columns scroll horizontally, cards are readable
3. Resize to 320px — still functional
4. Resize to 1920px — columns expand to use available space

### 6. Navigation back to positions list

1. On `/positions/1`, click the back arrow
2. **Expected**: Browser navigates to `/positions` (positions list page)

### 7. Empty state

1. Navigate to a position with no candidates
2. **Expected**: Columns display with a "No candidates in this stage" message in each

## Test Commands

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
```

## API References

- [API Contracts](./contracts/api-contracts.md)
- [Data Model](./data-model.md)
- [Full Spec](./spec.md)
