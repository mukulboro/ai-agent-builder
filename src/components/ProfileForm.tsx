import React from 'react';
import './ProfileForm.css';
import type { AgentConfig, AgentProfile } from '../types/agent';

interface ProfileFormProps {
  config: AgentConfig;
  profiles: AgentProfile[];
  onChange: (updates: Partial<AgentConfig>) => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ config, profiles, onChange }) => {
  return (
    <div className="profile-form">
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="agent-name">Agent Name</label>
          <input
            id="agent-name"
            type="text"
            className="input"
            placeholder="e.g. Nexus Research Assistant"
            value={config.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label htmlFor="role-identifier">Role Identifier</label>
          <select
            id="role-identifier"
            className="input"
            value={config.profileId}
            onChange={(e) => onChange({ profileId: e.target.value })}
          >
            <option value="">-- Select a Role --</option>
            {profiles.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="mission-statement">Core Mission Statement</label>
        <textarea
          id="mission-statement"
          className="input textarea"
          placeholder="Define the primary purpose of this agent..."
          rows={4}
          value={config.missionStatement}
          onChange={(e) => onChange({ missionStatement: e.target.value })}
        />
      </div>
    </div>
  );
};
