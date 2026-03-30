import React from 'react';
import './BuilderSection.css';

interface BuilderSectionProps {
  number: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const BuilderSection: React.FC<BuilderSectionProps> = ({ 
  number, 
  title, 
  description, 
  children,
  action 
}) => {
  return (
    <section className="builder-section">
      <div className="section-header">
        <div className="section-title-group">
          <div className="section-number">{number}</div>
          <h2 className="section-title">{title}</h2>
        </div>
        {action && <div className="section-action">{action}</div>}
      </div>
      {description && <p className="section-description">{description}</p>}
      <div className="section-content">
        {children}
      </div>
    </section>
  );
};
