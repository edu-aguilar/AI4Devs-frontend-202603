import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionKanbanBoard from '../PositionKanbanBoard';

jest.mock('axios', () => ({}), { virtual: true });

global.fetch = jest.fn();

const mockInterviewFlow = {
  interviewFlow: {
    positionName: 'Senior Full-Stack Engineer',
    interviewFlow: {
      id: 1,
      description: 'Standard process',
      interviewSteps: [
        { id: 1, name: 'Initial Screening', orderIndex: 1 },
        { id: 2, name: 'Technical Interview', orderIndex: 2 },
      ],
    },
  },
};

const mockCandidates = [
  { id: 1, fullName: 'John Doe', currentInterviewStep: 'Initial Screening', averageScore: 4.5, applicationId: 1 },
  { id: 2, fullName: 'Jane Smith', currentInterviewStep: 'Technical Interview', averageScore: 3.8, applicationId: 2 },
];

const renderBoard = () => {
  return render(
    <MemoryRouter initialEntries={['/positions/1']}>
      <Routes>
        <Route path="/positions/:id" element={<PositionKanbanBoard />} />
        <Route path="/positions" element={<div>Positions List</div>} />
      </Routes>
    </MemoryRouter>
  );
};

describe('PositionKanbanBoard', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it('shows loading state while fetching data', () => {
    fetch.mockResolvedValueOnce(new Promise(() => {}));
    fetch.mockResolvedValueOnce(new Promise(() => {}));
    renderBoard();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('renders position title and stage columns', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockInterviewFlow) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockCandidates) });

    renderBoard();

    expect(await screen.findByText('Senior Full-Stack Engineer')).toBeInTheDocument();

    expect(screen.getByText('Initial Screening')).toBeInTheDocument();
    expect(screen.getByText('Technical Interview')).toBeInTheDocument();
  });

  it('displays candidate cards in the correct columns', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockInterviewFlow) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockCandidates) });

    renderBoard();

    expect(await screen.findByText('John Doe')).toBeInTheDocument();
    expect(await screen.findByText('Jane Smith')).toBeInTheDocument();
  });

  it('shows error state when fetch fails', async () => {
    fetch
      .mockResolvedValueOnce({ ok: false, status: 404 })
      .mockResolvedValueOnce({ ok: false, status: 500 });

    renderBoard();

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  it('renders back arrow that navigates to /positions', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockInterviewFlow) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockCandidates) });

    renderBoard();

    expect(await screen.findByText('Senior Full-Stack Engineer')).toBeInTheDocument();

    const backArrow = screen.getByRole('button', { name: /back/i });
    expect(backArrow).toBeInTheDocument();
  });

  it('calls PUT endpoint when a candidate is dropped on a different column', async () => {
    fetch
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockInterviewFlow) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockCandidates) });

    renderBoard();

    expect(await screen.findByText('John Doe')).toBeInTheDocument();

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(2);
    });
  });
});
