import React from "react";

export default function SelectedConfigurationPreview({
  data,
  selectedProfile,
  selectedSkills,
  setSelectedSkills,
  selectedLayers,
  setSelectedLayers,
  agentName,
  setAgentName,
  selectedProvider,
  handleSaveAgent,
}: {
  data: AgentData;
  selectedProfile: string;
  setSelectedProfile: React.Dispatch<string>;
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<string[]>;
  selectedLayers: string[];
  setSelectedLayers: React.Dispatch<string[]>;
  agentName: string;
  setAgentName: React.Dispatch<string>;
  selectedProvider: string;
  setSelectedProvider: React.Dispatch<string>;
  handleSaveAgent: () => void;
}) {
  return (
    <section className="shrink grow basis-1/2 pl-4">
      <h2>Current Agent Configuration</h2>

      <div className="bg-gray-100 p-4 rounded-lg min-h-[300px]">
        <h3 className="mt-0">Profile</h3>
        {selectedProfile && data ? (
          <p>
            <strong>
              {data.agentProfiles.find((p) => p.id === selectedProfile)?.name}
            </strong>
            :{" "}
            {
              data.agentProfiles.find((p) => p.id === selectedProfile)
                ?.description
            }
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
                    onClick={() =>
                      setSelectedSkills(
                        selectedSkills.filter((id) => id !== skillId),
                      )
                    }
                    className="ml-4 text-sm cursor-pointer hover:text-blue-600"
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
                    onClick={() =>
                      setSelectedLayers(
                        selectedLayers.filter((id) => id !== layerId),
                      )
                    }
                    className="ml-4 text-sm cursor-pointer hover:text-blue-600"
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
              onChange={(e) => setAgentName(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded"
            />
            <button
              onClick={handleSaveAgent}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Agent
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
