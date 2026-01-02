import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="loading-overlay" role="status" aria-live="polite" aria-busy="true">
      <div className="spinner" aria-label="Cargando">
        <div className="spinner-circle"></div>
      </div>
      <p className="loading-text">Enviando datos...</p>
    </div>
  );
};

export default LoadingSpinner;

