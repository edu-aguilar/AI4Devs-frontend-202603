import React from 'react';
import { Card } from 'react-bootstrap';
import { useDraggable } from '@dnd-kit/core';

const CandidateCard = ({ candidate }) => {
  const score = candidate.averageScore != null ? candidate.averageScore : 'N/A';
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `candidate-${candidate.id}`,
    data: { candidate },
  });

  const style = {
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab',
  };

  return (
    <Card
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="mb-2 candidate-card"
      style={style}
    >
      <Card.Body className="p-3">
        <Card.Title className="mb-1 fs-6">{candidate.fullName}</Card.Title>
        <Card.Text className="mb-0 text-muted small">
          Score: {score}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default CandidateCard;
