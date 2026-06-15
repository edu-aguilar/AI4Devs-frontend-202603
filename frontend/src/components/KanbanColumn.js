import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import CandidateCard from './CandidateCard';

const KanbanColumn = ({ stageName, stageId, candidates }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${stageName}`,
    data: { stageName, stageId },
  });

  const style = {
    backgroundColor: isOver ? '#e9ecef' : '#f8f9fa',
    transition: 'background-color 0.2s ease',
  };

  return (
    <div
      ref={setNodeRef}
      className="kanban-column d-flex flex-column rounded p-3"
      style={{ minWidth: '280px', ...style }}
    >
      <h6 className="text-uppercase fw-bold mb-3 text-secondary" style={{ fontSize: '0.8rem' }}>
        {stageName}
        <span className="ms-2 text-muted fw-normal">({candidates.length})</span>
      </h6>
      <div className="kanban-column-body d-flex flex-column gap-2">
        {candidates.length === 0 ? (
          <p className="text-muted small mb-0 text-center py-3">No candidates in this stage</p>
        ) : (
          candidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
