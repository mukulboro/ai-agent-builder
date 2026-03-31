import type { AgentData } from '../hooks/useAgentData';

export interface SavedAgent {
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider?: string;
}

interface SavedAgentsListProps {
  data: AgentData | null;
  savedAgents: SavedAgent[];
  setSavedAgents: (agents: SavedAgent[]) => void;
  handleLoadAgent: (agent: SavedAgent) => void;
  handleDeleteAgent: (index: number) => void;
}

export function SavedAgentsList({
  data,
  savedAgents,
  setSavedAgents,
  handleLoadAgent,
  handleDeleteAgent,
}: SavedAgentsListProps) {
  if (savedAgents.length === 0) return null;

  return (
    <section className="p-8 bg-teal-50 rounded-2xl border border-teal-100 mt-12 shadow-sm">
      <div className="flex justify-between items-center mb-6 border-b border-teal-200 pb-4">
        <h2 className="text-2xl font-bold text-teal-900 m-0">Saved Agents</h2>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to clear all saved agents?')) {
              setSavedAgents([]);
              localStorage.removeItem('savedAgents');
            }
          }}
          className="px-4 py-2 bg-red-100 text-red-700 font-medium rounded hover:bg-red-200 transition-colors"
        >
          Clear All
        </button>
      </div>
      
      <div className="flex gap-6 flex-wrap">
        {savedAgents.map((agent, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-xl border border-teal-200 min-w-[260px] shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold text-teal-800 mb-4">{agent.name}</h3>
            
            <p className="text-sm text-gray-600 mb-2">
              <strong className="text-gray-800">Profile:</strong>{' '}
              {data?.agentProfiles.find((p) => p.id === agent.profileId)?.name || 'None Selected'}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong className="text-gray-800">Skills:</strong> {agent.skillIds?.length || 0} included
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong className="text-gray-800">Layers:</strong> {agent.layerIds?.length || 0} included
            </p>
            <p className="text-sm text-gray-600 mb-6">
              <strong className="text-gray-800">Provider:</strong> {agent.provider || 'None'}
            </p>
            
            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => handleLoadAgent(agent)}
                className="flex-1 px-3 py-2 bg-teal-600 text-white fill-current font-medium rounded shadow-sm hover:bg-teal-700 transition"
              >
                Load
              </button>
              <button
                onClick={() => handleDeleteAgent(index)}
                className="px-3 py-2 bg-red-600 text-white font-medium rounded shadow-sm hover:bg-red-700 transition"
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
