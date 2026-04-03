import type { AgentData, SavedAgent } from '../types';
import { Play, Trash2 } from 'lucide-react';

interface Props {
  agents: SavedAgent[];
  data: AgentData | null;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function SavedAgentsGallery({ agents, data, onLoad, onDelete, onClearAll }: Props) {
  return (
    <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ margin: 0, fontSize: '16px', color: '#fff', fontWeight: 600 }}>Saved Agents</h3>
        <button onClick={onClearAll} style={{ color: '#ff4444', background: 'transparent', border: 'none', fontSize: '13px', cursor: 'pointer', boxShadow: 'none' }}>Clear All</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {agents.map((agent, i) => {
          const profile = data?.agentProfiles?.find(p => p.id === agent.profileId);
          return (
            <div key={i} style={{ padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: '#fff', fontSize: '15px' }}>{agent.name}</h4>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>{profile?.name || 'No Profile'} • {agent.provider || 'No Provider'}</span>
                </div>
              </div>
              <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
                <span style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>{agent.skillIds.length} Skills</span>
                <span style={{ fontSize: '12px', color: 'var(--accent-purple)' }}>{agent.layerIds.length} Layers</span>
              </div>
              <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
                <button onClick={() => onLoad(agent)} style={{ flex: 1, padding: '8px', fontSize: '12px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '6px', color: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }}>
                  <Play size={12} /> Load
                </button>
                <button onClick={() => onDelete(agent.id)} style={{ padding: '8px', background: 'rgba(255,68,68,0.1)', border: 'none', borderRadius: '6px', color: '#ff4444', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
