import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { fetchPositions } from '../services/candidateService';

type Position = {
    id: number;
    title: string;
    status: string;
    location: string;
    applicationDeadline: string;
    employmentType: string;
};

const statusBadgeVariant = (status: string): string => {
    switch (status.toLowerCase()) {
        case 'open': return 'warning';
        case 'filled':
        case 'contratado': return 'success';
        case 'closed':
        case 'cerrado': return 'danger';
        case 'draft':
        case 'borrador': return 'secondary';
        default: return 'warning';
    }
};

const translateStatus = (status: string): string => {
    switch (status.toLowerCase()) {
        case 'open': return 'Abierto';
        case 'filled': return 'Contratado';
        case 'closed': return 'Cerrado';
        case 'draft': return 'Borrador';
        default: return status;
    }
};

const Positions: React.FC = () => {
    const navigate = useNavigate();
    const [positions, setPositions] = useState<Position[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadPositions = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchPositions();
                setPositions(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load positions');
            } finally {
                setLoading(false);
            }
        };
        loadPositions();
    }, []);

    const formatDate = (dateStr: string): string => {
        if (!dateStr) return 'N/A';
        return new Date(dateStr).toLocaleDateString();
    };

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
            <Container className="mt-5">
                <Alert variant="danger">
                    <Alert.Heading>Error</Alert.Heading>
                    <p>{error}</p>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">Posiciones</h2>
            <Row className="mb-4">
                <Col md={3}>
                    <Form.Control type="text" placeholder="Buscar por título" />
                </Col>
                <Col md={3}>
                    <Form.Control type="date" placeholder="Buscar por fecha" />
                </Col>
                <Col md={3}>
                    <Form.Control as="select">
                        <option value="">Estado</option>
                        <option value="open">Abierto</option>
                        <option value="filled">Contratado</option>
                        <option value="closed">Cerrado</option>
                        <option value="draft">Borrador</option>
                    </Form.Control>
                </Col>
                <Col md={3}>
                    <Form.Control as="select">
                        <option value="">Manager</option>
                        <option value="john_doe">John Doe</option>
                        <option value="jane_smith">Jane Smith</option>
                        <option value="alex_jones">Alex Jones</option>
                    </Form.Control>
                </Col>
            </Row>
            <Row>
                {positions.length === 0 ? (
                    <p className="text-center text-muted">No positions available</p>
                ) : (
                    positions.map((position) => (
                        <Col md={4} key={position.id} className="mb-4">
                            <Card className="shadow-sm">
                                <Card.Body>
                                    <Card.Title>{position.title}</Card.Title>
                                    <Card.Text>
                                        <strong>Location:</strong> {position.location}<br />
                                        <strong>Deadline:</strong> {formatDate(position.applicationDeadline)}
                                    </Card.Text>
                                    <span className={`badge ${statusBadgeVariant(position.status)} text-white`}>
                                        {translateStatus(position.status)}
                                    </span>
                                    <div className="d-flex justify-content-between mt-3">
                                        <Button variant="primary" onClick={() => navigate(`/positions/${position.id}`)}>
                                            Ver proceso
                                        </Button>
                                        <Button variant="secondary">Editar</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                )}
            </Row>
        </Container>
    );
};

export default Positions;
