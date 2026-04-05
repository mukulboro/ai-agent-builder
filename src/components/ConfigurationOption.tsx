import React from "react";
import { useFetch } from "../hooks/useFetchAPi";
import ProfileSelector from "./ProfileSelector";
import SkillsSelector from "./SkillsSelector";
import LayersSelector from "./LayerSelector";
import ProvidersSelector from "./ProviderSelector";
import SelectedConfigurationPreview from "./SelectedConfigurationPreview";

export default function ConfigurationOption({
  savedAgents,
  setSavedAgents,
  selectedProfile,
  setSelectedProfile,
  selectedSkills,
  setSelectedSkills,
  selectedLayers,
  setSelectedLayers,
  agentName,
  setAgentName,
  selectedProvider,
  setSelectedProvider,
}: {
  savedAgents: SavedAgent[];
  setSavedAgents: React.Dispatch<React.SetStateAction<SavedAgent[]>>;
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
}) {
  const { data, loading, error } = useFetch();

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      alert("Please enter a name for your agent.");
      return;
    }

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    };

    const updatedAgents = [...savedAgents, newAgent];
    setSavedAgents(updatedAgents);
    localStorage.setItem("savedAgents", JSON.stringify(updatedAgents));
    setAgentName("");
    alert(`Agent "${newAgent.name}" saved successfully!`);
  };
  return (
    <div className="flex gap-8">
      {/* Left pane: Selections */}
      <section className="shrink grow basis-1/2 border-r border-gray-300 pr-4">
        <h2>Configuration Options</h2>
        {error && <div className="text-red mt-4">Error: {error}</div>}

        {/* Show loading state explicitly */}
        {loading && (
          <div className="p-8 bg-background border-dashed  border-border mb-4">
            Fetching simulated API... (this takes 1-3 seconds to test loading
            states)
          </div>
        )}

        {!data && !loading && !error && <p>No data loaded.</p>}

        {data && (
          <div
            className="flex flex-col gap-6"
          >
            <ProfileSelector
              profiles={data.agentProfiles}
              selectedProfile={selectedProfile}
              setSelectedProfile={setSelectedProfile}
            />

            <SkillsSelector
              skills={data.skills}
              selectedSkills={selectedSkills}
              setSelectedSkills={setSelectedSkills}
            />

            <LayersSelector
              Layers={data.layers}
              selectedLayers={selectedLayers}
              setSelectedLayers={setSelectedLayers}
            />

            <ProvidersSelector
              selectedProvider={selectedProvider}
              setSelectedProvider={setSelectedProvider}
            />
          </div>
        )}
      </section>

      {/* Right pane: Selected configuration preview */}
      <SelectedConfigurationPreview
        data={data!}
        selectedProfile={selectedProfile}
        setSelectedProfile={setSelectedProfile}
        selectedSkills={selectedSkills}
        setSelectedSkills={setSelectedSkills}
        selectedLayers={selectedLayers}
        setSelectedLayers={setSelectedLayers}
        agentName={agentName}
        setAgentName={setAgentName}
        selectedProvider={selectedProvider}
        setSelectedProvider={setSelectedProvider}
        handleSaveAgent={handleSaveAgent}
      />
    </div>
  );
}
