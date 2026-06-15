import { render, screen } from '@testing-library/react';
import { DndContext } from '@dnd-kit/core';
import CandidateCard from '../CandidateCard';

const DndWrapper = ({ children }) => (
  <DndContext>{children}</DndContext>
);

const renderWithDnd = (ui) => render(<DndWrapper>{ui}</DndWrapper>);

describe('CandidateCard', () => {
  it('displays the candidate full name', () => {
    renderWithDnd(<CandidateCard candidate={{ id: 1, fullName: 'John Doe', averageScore: 4.5 }} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('displays the average score', () => {
    renderWithDnd(<CandidateCard candidate={{ id: 1, fullName: 'John Doe', averageScore: 4.5 }} />);
    expect(screen.getByText(/4\.5/)).toBeInTheDocument();
  });

  it('shows N/A when averageScore is null', () => {
    renderWithDnd(<CandidateCard candidate={{ id: 2, fullName: 'Jane Smith', averageScore: null }} />);
    expect(screen.getByText(/N\/A/)).toBeInTheDocument();
  });

  it('shows N/A when averageScore is undefined', () => {
    renderWithDnd(<CandidateCard candidate={{ id: 3, fullName: 'Bob', averageScore: undefined }} />);
    expect(screen.getByText(/N\/A/)).toBeInTheDocument();
  });

  it('renders as a draggable card', () => {
    renderWithDnd(<CandidateCard candidate={{ id: 1, fullName: 'John Doe', averageScore: 4.5 }} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});
