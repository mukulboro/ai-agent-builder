import { useState } from 'react';
import type { AgentData, SavedAgent } from '../types';

interface SavedAgentsProps {
  agents: SavedAgent[];
  data: AgentData | null;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function SavedAgents({ agents, data, onLoad, onDelete, onClearAll }: SavedAgentsProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  if (agents.length === 0) return null;

  const handleClearAll = () => {
    onClearAll();
    setShowConfirm(false);
  };

  return (
    <section className="rounded-lg bg-cyan-50 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="m-0">Saved Agents</h2>
        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="cursor-pointer rounded border-none bg-red-600 px-4 py-2 text-white"
          >
            Clear All
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm">Are you sure?</span>
            <button
              onClick={handleClearAll}
              className="cursor-pointer rounded border-none bg-red-600 px-4 py-2 text-white"
            >
              Yes, Clear
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="cursor-pointer rounded border-none bg-gray-500 px-4 py-2 text-white"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-6">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="min-w-[220px] rounded-lg border border-cyan-200 bg-white p-4 shadow-sm"
          >
            <h3 className="mt-0 text-cyan-800">{agent.name}</h3>
            <p className="my-2 text-sm">
              <strong>Profile:</strong>{' '}
              {data?.agentProfiles.find((p) => p.id === agent.profileId)?.name || 'None Selected'}
            </p>
            <p className="my-2 text-sm">
              <strong>Skills:</strong> {agent.skillIds?.length || 0} included
            </p>
            <p className="my-2 text-sm">
              <strong>Layers:</strong> {agent.layerIds?.length || 0} included
            </p>
            <p className="my-2 text-sm">
              <strong>Provider:</strong> {agent.provider || 'None'}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => onLoad(agent)}
                className="flex-1 cursor-pointer rounded border-none bg-cyan-700 px-3 py-2 text-white"
              >
                Load
              </button>
              <button
                onClick={() => onDelete(agent.id)}
                className="cursor-pointer rounded border-none bg-red-600 px-3 py-2 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
