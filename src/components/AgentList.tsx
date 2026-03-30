import React from 'react';
import './AgentList.css';
import type { SavedAgent, AgentData } from '../types/agent';

interface AgentListProps {
  agents: SavedAgent[];
  data: AgentData | null;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (id: string) => void;
  onCreateNew: () => void;
}

export const AgentList: React.FC<AgentListProps> = ({ 
  agents, 
  data, 
  onLoad, 
  onDelete, 
  onCreateNew 
}) => {
  return (
    <div className="agent-list-view">
      <div className="list-header">
        <div>
          <h1 className="main-title">My Agents</h1>
          <p className="main-subtitle">Manage and deploy your existing cognitive entities.</p>
        </div>
        <button className="btn btn-primary" onClick={onCreateNew}>
          + Create New Agent
        </button>
      </div>

      {agents.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-icon">🤖</div>
          <h3>No Agents Found</h3>
          <p>You haven't created any agents yet. Start by building your first AI personality.</p>
          <button className="btn btn-primary" onClick={onCreateNew}>
            Build Your First Agent
          </button>
        </div>
      ) : (
        <div className="agents-grid">
          {agents.map((agent) => {
            const profile = data?.agentProfiles.find(p => p.id === agent.profileId);
            return (
              <div key={agent.id} className="agent-card card">
                <div className="agent-card-header">
                  <div className="agent-avatar-small">
                    <img src="/avatar.png" alt="" />
                  </div>
                  <div className="agent-info">
                    <h3 className="agent-name">{agent.name}</h3>
                    <span className="agent-role-badge">{profile?.name || 'Technical Consultant'}</span>
                  </div>
                </div>
                
                <div className="agent-stats">
                  <div className="stat">
                    <span className="stat-value">{agent.skillIds.length}</span>
                    <span className="stat-label">Skills</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{agent.layerIds.length}</span>
                    <span className="stat-label">Layers</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">94%</span>
                    <span className="stat-label">Eff.</span>
                  </div>
                </div>

                <div className="agent-card-footer">
                  <button 
                    className="btn btn-outline btn-sm flex-1"
                    onClick={() => onLoad(agent)}
                  >
                    Edit Agent
                  </button>
                  <button 
                    className="btn btn-danger-outline btn-sm icon-only"
                    onClick={() => onDelete(agent.id)}
                    title="Delete Agent"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
