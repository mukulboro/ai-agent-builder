import React from 'react';
import './HireMe.css';

interface HireMeProps {
  featureName: string;
}

export const HireMe: React.FC<HireMeProps> = ({ featureName }) => {
  return (
    <div className="hire-me-container">
      <div className="hire-me-card card shadow-lg">
        <div className="hire-me-icon">🚀</div>
        <h2 className="hire-me-title">Unlock {featureName}</h2>
        <p className="hire-me-text">
          I'm a professional Frontend Engineer specialized in building advanced AI interfaces like this one. 
          The <strong>{featureName}</strong> module is currently in development.
        </p>
        <div className="hire-me-banner">
          <p>Want this feature fully implemented with real-world integrations?</p>
          <a href="https://www.aayushdangol16.com.np/resume/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Hire Me for the Job
          </a>
        </div>
        <div className="hire-me-footer">
          <p>Custom LLM Integrations • Real-time Data Visualization • Scalable React Architectures</p>
        </div>
      </div>
    </div>
  );
};
