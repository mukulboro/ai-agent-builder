import type { AgentData } from '../types';

interface AgentPreviewProps {
  data: AgentData | null;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  selectedProvider: string;
  agentName: string;
  onRemoveSkill: (skillId: string) => void;
  onRemoveLayer: (layerId: string) => void;
  onAgentNameChange: (name: string) => void;
  onSave: () => void;
}

export function AgentPreview({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  agentName,
  onRemoveSkill,
  onRemoveLayer,
  onAgentNameChange,
  onSave,
}: AgentPreviewProps) {
  const profile = data?.agentProfiles.find((p) => p.id === selectedProfile);

  return (
    <section className="flex-[1_1_50%] pl-4">
      <h2>Current Agent Configuration</h2>

      <div className="min-h-[300px] rounded-lg bg-gray-100 p-4">
        <h3 className="mt-0">Profile</h3>
        {selectedProfile && data ? (
          <p>
            <strong>{profile?.name}</strong>: {profile?.description}
          </p>
        ) : (
          <p className="text-gray-500">No profile selected.</p>
        )}

        <h3>Selected Skills</h3>
        {selectedSkills.length > 0 && data ? (
          <ul className="pl-6">
            {selectedSkills.map((skillId) => {
              const skill = data.skills.find((s) => s.id === skillId);
              return (
                <li key={skillId} className="mb-2">
                  {skill?.name}
                  <button
                    onClick={() => onRemoveSkill(skillId)}
                    className="ml-4 cursor-pointer text-xs"
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-gray-500">No skills added.</p>
        )}

        <h3>Selected Layers</h3>
        {selectedLayers.length > 0 && data ? (
          <ul className="pl-6">
            {selectedLayers.map((layerId) => {
              const layer = data.layers.find((l) => l.id === layerId);
              return (
                <li key={layerId} className="mb-2">
                  {layer?.name}
                  <button
                    onClick={() => onRemoveLayer(layerId)}
                    className="ml-4 cursor-pointer text-xs"
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-gray-500">No layers added.</p>
        )}

        <h3>Selected Provider</h3>
        {selectedProvider ? (
          <p>
            <strong>{selectedProvider}</strong>
          </p>
        ) : (
          <p className="text-gray-500">No provider selected.</p>
        )}

        <div className="mt-8 border-t border-gray-300 pt-4">
          <h3 className="mt-0">Save This Agent</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter agent name..."
              value={agentName}
              onChange={(e) => onAgentNameChange(e.target.value)}
              className="flex-1 p-2"
            />
            <button onClick={onSave} className="px-4 py-2">
              Save Agent
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
