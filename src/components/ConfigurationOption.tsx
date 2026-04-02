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
  const { data, loading, error, refetch } = useFetch();

  const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value;
    if (layerId && !selectedLayers.includes(layerId)) {
      selectedLayers.push(layerId);
      setSelectedLayers(selectedLayers);
    }
    e.target.value = ""; // Reset dropdown

    refetch();
  };

  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value;
    if (skillId && !selectedSkills.includes(skillId)) {
      setSelectedSkills([...selectedSkills, skillId]);
    }
    e.target.value = ""; // Reset dropdown

    refetch();
  };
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
    <div style={{ display: "flex", gap: "2rem", flexDirection: "row" }}>
      {/* Left pane: Selections */}
      <section
        style={{
          flex: "1 1 50%",
          borderRight: "1px solid #ccc",
          paddingRight: "1rem",
        }}
      >
        <h2>Configuration Options</h2>
        {error && (
          <div style={{ color: "red", marginBottom: "1rem" }}>
            Error: {error}
          </div>
        )}

        {/* Show loading state explicitly */}
        {loading && (
          <div
            style={{
              padding: "2rem",
              background: "#f0f8ff",
              border: "1px dashed #0066cc",
              marginBottom: "1rem",
            }}
          >
            Fetching simulated API... (this takes 1-3 seconds to test loading
            states)
          </div>
        )}

        {!data && !loading && !error && <p>No data loaded.</p>}

        {data && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <ProfileSelector
              profiles={data.agentProfiles}
              selectedProfile={selectedProfile}
              setSelectedProfile={setSelectedProfile}
              refetch={refetch}
            />

            <SkillsSelector
              skills={data.skills}
              handleSkillSelect={handleSkillSelect}
            />

            <LayersSelector
              Layers={data.layers}
              handleLayerselect={handleLayerSelect}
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
