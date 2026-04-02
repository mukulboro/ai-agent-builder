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
    <section style={{ flex: "1 1 50%", paddingLeft: "1rem" }}>
      <h2>Current Agent Configuration</h2>

      <div
        style={{
          background: "#f5f5f5",
          padding: "1rem",
          borderRadius: "8px",
          minHeight: "300px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Profile</h3>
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
          <p style={{ color: "#888" }}>No profile selected.</p>
        )}

        <h3>Selected Skills</h3>
        {selectedSkills.length > 0 && data ? (
          <ul style={{ paddingLeft: "1.5rem" }}>
            {selectedSkills.map((skillId) => {
              const skill = data.skills.find((s) => s.id === skillId);
              return (
                <li key={skillId} style={{ marginBottom: "0.5rem" }}>
                  {skill?.name}
                  <button
                    onClick={() =>
                      setSelectedSkills(
                        selectedSkills.filter((id) => id !== skillId),
                      )
                    }
                    style={{
                      marginLeft: "1rem",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p style={{ color: "#888" }}>No skills added.</p>
        )}

        <h3>Selected Layers</h3>
        {selectedLayers.length > 0 && data ? (
          <ul style={{ paddingLeft: "1.5rem" }}>
            {selectedLayers.map((layerId) => {
              const layer = data.layers.find((l) => l.id === layerId);
              return (
                <li key={layerId} style={{ marginBottom: "0.5rem" }}>
                  {layer?.name}
                  <button
                    onClick={() =>
                      setSelectedLayers(
                        selectedLayers.filter((id) => id !== layerId),
                      )
                    }
                    style={{
                      marginLeft: "1rem",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p style={{ color: "#888" }}>No layers added.</p>
        )}

        <h3>Selected Provider</h3>
        {selectedProvider ? (
          <p>
            <strong>{selectedProvider}</strong>
          </p>
        ) : (
          <p style={{ color: "#888" }}>No provider selected.</p>
        )}

        <div
          style={{
            marginTop: "2rem",
            borderTop: "1px solid #ddd",
            paddingTop: "1rem",
          }}
        >
          <h3 style={{ marginTop: 0 }}>Save This Agent</h3>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              placeholder="Enter agent name..."
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              style={{ flex: 1, padding: "0.5rem" }}
            />
            <button
              onClick={handleSaveAgent}
              style={{ padding: "0.5rem 1rem" }}
            >
              Save Agent
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
