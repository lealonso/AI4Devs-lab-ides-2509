import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { candidatesApi } from '../services/api/candidates.api';
import { Candidate } from '../types/candidate.types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await candidatesApi.getAllCandidates();
      // Ordenar por fecha de creación (más reciente primero)
      const sorted = data.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setCandidates(sorted);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar candidatos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCandidate = () => {
    navigate('/add-candidate');
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard - Sistema ATS</h1>
      </header>
      
      <main className="dashboard-content">
        <div className="dashboard-actions">
          <button 
            className="btn-add-candidate"
            onClick={handleAddCandidate}
            aria-label="Añadir nuevo candidato"
          >
            + Añadir Candidato
          </button>
        </div>

        {loading && <LoadingSpinner />}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="candidates-section">
            <h2>Candidatos ({candidates.length})</h2>
            
            {candidates.length === 0 ? (
              <div className="empty-state">
                <p>No hay candidatos registrados aún.</p>
                <p>Comienza añadiendo tu primer candidato.</p>
              </div>
            ) : (
              <div className="candidates-list">
                {candidates.map((candidate) => (
                  <div key={candidate.id} className="candidate-card">
                    <div className="candidate-header">
                      <h3>{candidate.firstName} {candidate.lastName}</h3>
                      <span className="candidate-date">
                        {formatDate(candidate.createdAt)}
                      </span>
                    </div>
                    <div className="candidate-info">
                      <p><strong>Email:</strong> {candidate.email}</p>
                      <p><strong>Teléfono:</strong> {candidate.phone}</p>
                      <p><strong>Dirección:</strong> {candidate.address}</p>
                    </div>
                    <div className="candidate-details">
                      <div className="detail-item">
                        <strong>Educación:</strong> {candidate.education.length} registro(s)
                      </div>
                      <div className="detail-item">
                        <strong>Experiencia:</strong> {candidate.workExperience.length} registro(s)
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

