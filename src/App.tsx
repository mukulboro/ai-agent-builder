import { useAgentBuilderLogic } from "./logic";

// ------------------- Types -------------------
type Option = {
  id: string;
  name: string;
  category?: string;
  type?: string;
};

// Type-safe Dropdown Props
type DropdownProps =
  | {
      label: string;
      options: Option[];
      value: string;
      onSelect: (value: string) => void;
      multiple?: false;
      showTag?: false;
      tagColor?: string;
    }
  | {
      label: string;
      options: Option[];
      value: string[];
      onSelect: (value: string[]) => void;
      multiple: true;
      showTag?: boolean;
      tagColor?: string;
    };

// ------------------- Dropdown Component -------------------
function Dropdown({
  label,
  options,
  value,
  onSelect,
  multiple = false,
  showTag = false,
  tagColor = "bg-gray-200 text-gray-800",
}: DropdownProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;

    if (multiple) {
      
      if (Array.isArray(value) && typeof onSelect === "function") {
        if (!value.includes(selectedValue)) {
          (onSelect as (val: string[]) => void)([...value, selectedValue]);
        }
      }
    } else {
      // in single mode
      (onSelect as (val: string) => void)(selectedValue);
    }
  };

  const handleRemove = (val: string) => {
    if (multiple && Array.isArray(value)) {
      (onSelect as (val: string[]) => void)(value.filter((v) => v !== val));
    }
  };

  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label}</label>
      <select
        onChange={handleChange}
        value={multiple ? "" : (value as string)}
        className="w-full p-3 border border-gray-300 rounded-md"
      >
        <option value="" disabled>
          -- Select {label} --
        </option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name} {opt.category ? `(${opt.category})` : ""}{" "}
            {opt.type ? `(${opt.type})` : ""}
          </option>
        ))}
      </select>

      {multiple && showTag && Array.isArray(value) && (
        <div className="mt-2 flex flex-wrap gap-2">
          {value.map((val) => {
            const selectedOption = options.find((o) => o.id === val);
            if (!selectedOption) return null;
            return (
              <span
                key={val}
                className={`${tagColor} flex items-center px-3 py-1 rounded-sm text-sm`}
              >
                {selectedOption.name}
                <button
                  onClick={() => handleRemove(val)}
                  className="ml-2 font-bold hover:text-red-600"
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ------------------- App Component -------------------
function App() {
  const {
    data,
    loading,
    error,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    agentName,
    savedAgents,
    selectedProvider,
    sessionTime,
    fetchAPI,
    handleDeleteAgent,
    handleSaveAgent,
    handleLoadAgent,
    setSelectedProfile,
    setAgentName,
    setSelectedProvider,
    setSelectedSkills,
    setSelectedLayers,
    setSavedAgents,
  } = useAgentBuilderLogic();

  return (
    <div className="flex flex-col min-h-screen font-sans bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="p-6 bg-white shadow-sm border-b border-gray-200">
        <h1 className="text-2xl font-semibold">AI Agent Builder</h1>
        <p className="text-gray-500 mt-1">
          Design your custom AI personality and capability set.
        </p>
        <div className="flex gap-4 items-center mt-3">
          <button
            onClick={fetchAPI}
            disabled={loading}
            className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition disabled:opacity-50"
          >
            {loading
              ? "Fetching Configuration..."
              : "Reload Configuration Data"}
          </button>
          <span className="text-sm text-gray-400">
            Session Active: {sessionTime}s
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex flex-col gap-8 flex-1 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Pane */}
          <section className="flex-1 bg-white rounded-lg shadow p-6 min-w-[300px]">
            <h2 className="text-lg font-semibold mb-4">
              Configuration Options
            </h2>

            {error && (
              <div className="text-red-600 mb-4 font-medium">Error: {error}</div>
            )}

            {loading && (
              <div className="p-4 bg-teal-100 border border-teal-400 rounded-md mb-4 text-teal-800 text-sm">
                Fetching simulated API... (takes 1-3 seconds)
              </div>
            )}

            {!data && !loading && !error && <p>No data loaded.</p>}

            {data && (
              <div className="flex flex-col gap-4">
                <Dropdown
                  label="Base Profile"
                  options={data.agentProfiles}
                  value={selectedProfile}
                  onSelect={setSelectedProfile}
                />

                <Dropdown
                  label="Add Skill"
                  options={data.skills}
                  value={selectedSkills}
                  onSelect={setSelectedSkills}
                  multiple
                  showTag
                  tagColor="bg-teal-200 text-teal-900"
                />

                <Dropdown
                  label="Add Personality Layer"
                  options={data.layers}
                  value={selectedLayers}
                  onSelect={setSelectedLayers}
                  multiple
                  showTag
                  tagColor="bg-pink-100 text-pink-800"
                />

                <Dropdown
                  label="AI Provider"
                  options={[
                    { id: "Gemini", name: "Gemini" },
                    { id: "ChatGPT", name: "ChatGPT" },
                    { id: "Kimi", name: "Kimi" },
                    { id: "Claude", name: "Claude" },
                    { id: "DeepSeek", name: "DeepSeek" },
                  ]}
                  value={selectedProvider}
                  onSelect={setSelectedProvider}
                />
              </div>
            )}
          </section>

          {/* Right Pane */}
          <section className="flex-1 bg-white rounded-lg shadow p-6 min-w-[300px]">
            <h2 className="text-lg font-semibold mb-4">
              Current Agent Configuration
            </h2>

            <div className="bg-gray-50 p-4 rounded-md min-h-[350px] flex flex-col gap-4">
              {/* Profile */}
              <h3 className="font-semibold">Profile</h3>
              {selectedProfile && data ? (
                <p className="text-sm bg-gray-200 py-1 px-3 rounded-full font-semibold">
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
                <p className="text-gray-400">No profile selected.</p>
              )}

              {/* Selected Skills */}
              <h3 className="font-semibold">Selected Skills</h3>
              {selectedSkills.length > 0 && data ? (
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map((skillId) => {
                    const skill = data.skills.find((s) => s.id === skillId);
                    if (!skill) return null;
                    return (
                      <span
                        key={skillId}
                        className="flex items-center bg-teal-200 text-teal-900 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-400">No skills added.</p>
              )}

              {/* Selected Layers */}
              <h3 className="font-semibold">Selected Layers</h3>
              {selectedLayers.length > 0 && data ? (
                <div className="flex flex-wrap gap-2">
                  {selectedLayers.map((layerId) => {
                    const layer = data.layers.find((l) => l.id === layerId);
                    if (!layer) return null;
                    return (
                      <span
                        key={layerId}
                        className="flex items-center bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {layer.name}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-400">No layers added.</p>
              )}

              {/* Selected Provider */}
              <h3 className="font-semibold">Selected Provider</h3>
              {selectedProvider ? (
                <div className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold text-sm">
                  {selectedProvider}
                </div>
              ) : (
                <p className="text-gray-400">No provider selected.</p>
              )}

              {/* Save Agent */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h3 className="font-semibold mb-2">Save This Agent</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter agent name..."
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="flex-1 p-2 border border-gray-300 rounded-md font-semibold"
                  />
                  <button
                    onClick={handleSaveAgent}
                    className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition font-semibold"
                  >
                    Save Agent
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Saved Agents */}
        {savedAgents.length > 0 && (
          <section className="bg-teal-50 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Saved Agents</h2>
              <button
                onClick={() => {
                  if (
                    confirm("Are you sure you want to clear all saved agents?")
                  ) {
                    setSavedAgents([]);
                    localStorage.removeItem("savedAgents");
                  }
                }}
                className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-4">
              {savedAgents.map((agent, index) => (
                <div
                  key={index}
                  className="p-4 bg-white rounded-lg border border-teal-200 shadow min-w-[220px] flex flex-col gap-2"
                >
                  <h3 className="text-teal-800 font-semibold">{agent.name}</h3>
                  <p className="text-sm">
                    <strong>Profile:</strong>{" "}
                    {data?.agentProfiles.find((p) => p.id === agent.profileId)
                      ?.name || "None Selected"}
                  </p>
                  <p className="text-sm">
                    <strong>Skills:</strong> {agent.skillIds?.length || 0}{" "}
                    included
                  </p>
                  <p className="text-sm">
                    <strong>Layers:</strong> {agent.layerIds?.length || 0}{" "}
                    included
                  </p>
                  <p className="text-sm">
                    <strong>Provider:</strong> {agent.provider || "None"}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleLoadAgent(agent)}
                      className="flex-1 px-2 py-1 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => handleDeleteAgent(index)}
                      className="flex-1 px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;