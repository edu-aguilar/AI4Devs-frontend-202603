import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button, Spinner, Alert, Toast, ToastContainer } from 'react-bootstrap';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import {
  fetchPositionInterviewFlow,
  fetchCandidatesByPosition,
  updateCandidateStage,
} from '../services/candidateService';
import KanbanColumn from './KanbanColumn';
import CandidateCard from './CandidateCard';

const PositionKanbanBoard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [positionName, setPositionName] = useState('');
  const [stages, setStages] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCandidate, setActiveCandidate] = useState(null);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [flowData, candidatesData] = await Promise.all([
          fetchPositionInterviewFlow(id),
          fetchCandidatesByPosition(id),
        ]);

        const interviewSteps = flowData.interviewFlow.interviewFlow.interviewSteps.sort(
          (a, b) => a.orderIndex - b.orderIndex
        );

        setPositionName(flowData.interviewFlow.positionName);
        setStages(interviewSteps);
        setCandidates(candidatesData);
      } catch (err) {
        setError(err.message || 'Failed to load board data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const getCandidatesForStage = (stageName) => {
    return candidates.filter((c) => c.currentInterviewStep === stageName);
  };

  const handleDragStart = useCallback((event) => {
    const { active } = event;
    setActiveCandidate(active.data.current.candidate);
  }, []);

  const handleDragEnd = useCallback(
    async (event) => {
      const { active, over } = event;
      setActiveCandidate(null);

      if (!over) return;

      const candidate = active.data.current.candidate;
      const targetStageName = over.data.current?.stageName;
      const targetStageId = over.data.current?.stageId;
      if (!targetStageName || !targetStageId) return;

      const sourceStageName = candidate.currentInterviewStep;
      if (sourceStageName === targetStageName) return;

      const previousCandidates = [...candidates];

      setCandidates((prev) =>
        prev.map((c) =>
          c.id === candidate.id
            ? { ...c, currentInterviewStep: targetStageName }
            : c
        )
      );

      try {
        await updateCandidateStage(candidate.id, {
          applicationId: candidate.applicationId,
          currentInterviewStep: targetStageId,
        });
      } catch (err) {
        setCandidates(previousCandidates);
        setErrorMessage(err.message || 'Failed to update candidate stage');
        setShowError(true);
      }
    },
    [candidates]
  );

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error}</p>
        </Alert>
        <Button variant="outline-secondary" onClick={() => navigate('/positions')}>
          Back to positions
        </Button>
      </Container>
    );
  }

  return (
    <Container fluid className="py-3">
      <div className="d-flex align-items-center mb-4">
        <Button
          variant="link"
          className="text-decoration-none p-0 me-2"
          onClick={() => navigate('/positions')}
          aria-label="Back to positions list"
        >
          &larr;
        </Button>
        <h4 className="mb-0">{positionName}</h4>
      </div>
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="kanban-board d-flex gap-3 overflow-auto pb-2" style={{ minHeight: '60vh' }}>
          {stages.map((stage) => (
            <KanbanColumn
              key={stage.id}
              stageName={stage.name}
              stageId={stage.id}
              candidates={getCandidatesForStage(stage.name)}
            />
          ))}
        </div>
        <DragOverlay>
          {activeCandidate ? (
            <CandidateCard candidate={activeCandidate} />
          ) : null}
        </DragOverlay>
      </DndContext>
      <ToastContainer position="top-end" className="p-3">
        <Toast
          onClose={() => setShowError(false)}
          show={showError}
          delay={5000}
          autohide
          bg="danger"
        >
          <Toast.Header>
            <strong className="me-auto">Error</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{errorMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
};

export default PositionKanbanBoard;
