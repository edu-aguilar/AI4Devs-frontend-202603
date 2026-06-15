import { render, screen } from '@testing-library/react';
import { DndContext } from '@dnd-kit/core';
import KanbanColumn from '../KanbanColumn';

const mockCandidates = [
  { id: 1, fullName: 'Alice', averageScore: 4.0, applicationId: 1, currentInterviewStep: 'Screening' },
  { id: 2, fullName: 'Bob', averageScore: 3.5, applicationId: 2, currentInterviewStep: 'Screening' },
];

const renderWithDnd = (ui) => render(<DndContext>{ui}</DndContext>);

describe('KanbanColumn', () => {
  it('renders the stage name as column header', () => {
    renderWithDnd(<KanbanColumn stageName="Initial Screening" candidates={[]} />);
    expect(screen.getByText('Initial Screening')).toBeInTheDocument();
  });

  it('renders candidate cards when provided', () => {
    renderWithDnd(<KanbanColumn stageName="Screening" candidates={mockCandidates} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('shows empty state message when no candidates', () => {
    renderWithDnd(<KanbanColumn stageName="Final Round" candidates={[]} />);
    expect(screen.getByText(/no candidates/i)).toBeInTheDocument();
  });
});
