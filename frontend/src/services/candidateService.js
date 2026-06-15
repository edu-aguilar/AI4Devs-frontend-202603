import axios from 'axios';

export const uploadCV = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await axios.post('http://localhost:3010/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error al subir el archivo:', error.response.data);
    }
};

export const sendCandidateData = async (candidateData) => {
    try {
        const response = await axios.post('http://localhost:3010/candidates', candidateData);
        return response.data;
    } catch (error) {
        throw new Error('Error al enviar datos del candidato:', error.response.data);
    }
};

const API_BASE = 'http://localhost:3010';

export const fetchPositions = async () => {
    const response = await fetch(`${API_BASE}/positions`);
    if (!response.ok) throw new Error('Failed to fetch positions');
    return response.json();
};

export const fetchPositionInterviewFlow = async (positionId) => {
    const response = await fetch(`${API_BASE}/position/${positionId}/interviewflow`);
    if (!response.ok) throw new Error('Failed to fetch interview flow');
    return response.json();
};

export const fetchCandidatesByPosition = async (positionId) => {
    const response = await fetch(`${API_BASE}/position/${positionId}/candidates`);
    if (!response.ok) throw new Error('Failed to fetch candidates');
    return response.json();
};

export const updateCandidateStage = async (candidateId, { applicationId, currentInterviewStep }) => {
    const response = await fetch(`${API_BASE}/candidates/${candidateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId, currentInterviewStep }),
    });
    if (!response.ok) throw new Error('Failed to update candidate stage');
    return response.json();
};