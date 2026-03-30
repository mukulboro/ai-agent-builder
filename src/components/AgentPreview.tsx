import React from 'react';
import './AgentPreview.css';
import type { AgentConfig, AgentData } from '../types/agent';

interface AgentPreviewProps {
  config: AgentConfig;
  data: AgentData | null;
}

export const AgentPreview: React.FC<AgentPreviewProps> = ({ config, data }) => {
  const profile = data?.agentProfiles.find(p => p.id === config.profileId);
  const skills = data?.skills.filter(s => config.skillIds.includes(s.id)) || [];
  
  return (
    <div className="agent-preview-card">
      <div className="preview-status">
        <span className="status-dot"></span>
      </div>
      
      <div className="preview-header">
        <div className="avatar-wrapper">
          <img src="/avatar.png" alt="Agent Avatar" className="preview-avatar" />
        </div>
        <h2 className="preview-name">{config.name || 'Nexus Assistant'}</h2>
        <p className="preview-role">{profile?.name || 'Technical Consultant'}</p>
      </div>

      <div className="preview-section">
        <h3 className="preview-section-title">
          <span className="icon">📍</span> ACTIVE SKILLS
        </h3>
        <div className="preview-skills">
          {skills.map(s => (
            <span key={s.id} className="skill-badge">{s.id.replace('sk_', '').toUpperCase()}</span>
          ))}
          {skills.length === 0 && <span className="empty-preview">No skills selected</span>}
        </div>
      </div>

      <div className="preview-section">
        <h3 className="preview-section-title">
          <span className="icon">💬</span> SAMPLE RESPONSE
        </h3>
        <div className="sample-box">
          <p>
            "{config.name || 'Agent'}: Based on the aggregate parameters provided, 
            I have synthesized a three-tier architectural strategy that prioritizes 
            high-availability and low-latency throughput..."
          </p>
        </div>
      </div>

      <div className="preview-footer">
        <div className="stats-row">
          <span className="stat-label">TOKEN EFFICIENCY</span>
          <span className="stat-value">94%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '94%' }}></div>
        </div>
        
        <button className="btn btn-primary full-width mt-1">
          Test Agent In Sandbox
        </button>
      </div>
    </div>
  );
};
