import { useState, useEffect } from "react";
import Header from "./components/Header";
import ConfigurationOption from "./components/ConfigurationOption";
import SavedAgents from "./components/SavedAgents";

function App() {
  // Selection states
  const [selectedProfile, setSelectedProfile] = useState<string>("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  // Saving states
  const [agentName, setAgentName] = useState("");
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>("");

  const handleDeleteAgent = (indexToRemove: number) => {
    const updatedAgents = savedAgents.filter(
      (_, index) => index !== indexToRemove,
    );
    setSavedAgents(updatedAgents);
    localStorage.setItem("savedAgents", JSON.stringify(updatedAgents));
  };

  useEffect(() => {
    // Load saved agents from local storage on component mount
    const saved = localStorage.getItem("savedAgents");
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved agents", e);
      }
    }
  }, []);

  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      if (agentName !== "") {
        console.log(
          `[Analytics Heartbeat] User is working on agent named: "${agentName}"`,
        );
      } else {
        console.log(
          `[Analytics Heartbeat] User is working on an unnamed agent draft...`,
        );
      }
    }, 8000);

    return () => clearInterval(analyticsInterval);
  }, []);

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || "");
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || "");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        padding: "1rem",
        fontFamily: "sans-serif",
      }}
    >
      <Header />

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          flex: 1,
        }}
      >
        <ConfigurationOption
          savedAgents={savedAgents}
          setSavedAgents={setSavedAgents}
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
        />

        <SavedAgents
          savedAgents={savedAgents}
          setSavedAgents={setSavedAgents}
          handleLoadAgent={handleLoadAgent}
          handleDeleteAgent={handleDeleteAgent}
        />
      </main>
    </div>
  );
}

export default App;
