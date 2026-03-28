import { useEffect, useMemo, useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core/dist/types";
import { arrayMove } from "@dnd-kit/sortable";
import { Bot, Cpu, RotateCcw, Save, Trash2 } from "lucide-react";

import Header from "./components/Header";
import SelectField from "./components/SelectField";
import BuilderCanvas from "./components/BuilderCanvas";
import SummaryCard from "./components/SummaryCard";
import SavedAgentCard from "./components/SavedAgentCard";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { AgentData, BuilderItem, Layer, SavedAgent, Skill } from "./types";
import { PROVIDERS } from "./utils/helpers";
import ViewCV from "./components/ViewCV";

function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedProfile, setSelectedProfile] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  const [agentName, setAgentName] = useState("");
  const [savedAgents, setSavedAgents] = useLocalStorage<SavedAgent[]>(
    "savedAgents",
    [],
  );
  const [selectedProvider, setSelectedProvider] = useState("");
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      console.log(
        `[Analytics Heartbeat] Draft: ${agentName || "Unnamed agent"}`,
      );
    }, 8000);

    return () => clearInterval(analyticsInterval);
  }, [agentName]);

  const fetchAPI = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/data.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const jsonData: AgentData = await response.json();
      setData(jsonData);
    } catch (err: any) {
      console.error("Error fetching data:", err);
      setError(err.message || "Failed to fetch agent data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  const profile = useMemo(
    () => data?.agentProfiles.find((p) => p.id === selectedProfile),
    [data, selectedProfile],
  );

  const skillObjects = useMemo(
    () =>
      selectedSkills
        .map((id) => data?.skills.find((s) => s.id === id))
        .filter(Boolean) as Skill[],
    [selectedSkills, data],
  );

  const layerObjects = useMemo(
    () =>
      selectedLayers
        .map((id) => data?.layers.find((l) => l.id === id))
        .filter(Boolean) as Layer[],
    [selectedLayers, data],
  );

  const builderItems: BuilderItem[] = [
    ...skillObjects.map((skill) => ({
      id: skill.id,
      name: skill.name,
      subtitle: `Skill • ${skill.category}`,
      kind: "skill" as const,
    })),
    ...layerObjects.map((layer) => ({
      id: layer.id,
      name: layer.name,
      subtitle: `Layer • ${layer.type}`,
      kind: "layer" as const,
    })),
  ];

  const handleSkillAdd = (skillId: string) => {
    if (!skillId || selectedSkills.includes(skillId)) return;
    setSelectedSkills((prev) => [...prev, skillId]);
  };

  const handleLayerAdd = (layerId: string) => {
    if (!layerId || selectedLayers.includes(layerId)) return;
    setSelectedLayers((prev) => [...prev, layerId]);
  };

  const handleRemoveItem = (id: string) => {
    setSelectedSkills((prev) => prev.filter((item) => item !== id));
    setSelectedLayers((prev) => prev.filter((item) => item !== id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = builderItems.findIndex((item) => item.id === active.id);
    const newIndex = builderItems.findIndex((item) => item.id === over.id);

    const reordered = arrayMove(builderItems, oldIndex, newIndex);

    const newSkills = reordered
      .filter((item) => item.kind === "skill")
      .map((item) => item.id);

    const newLayers = reordered
      .filter((item) => item.kind === "layer")
      .map((item) => item.id);

    setSelectedSkills(newSkills);
    setSelectedLayers(newLayers);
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

    setSavedAgents((prev) => [...prev, newAgent]);
    setAgentName("");
  };

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || "");
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers(agent.layerIds || []);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || "");
  };

  const handleDeleteAgent = (indexToRemove: number) => {
    setSavedAgents((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const resetBuilder = () => {
    setSelectedProfile("");
    setSelectedSkills([]);
    setSelectedLayers([]);
    setSelectedProvider("");
    setAgentName("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header
          loading={loading}
          sessionTime={sessionTime}
          onReload={fetchAPI}
        />

        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        <main className="grid gap-6 lg:grid-cols-[1.05fr_1.2fr]">
          {/* Left Panel */}
          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-indigo-500/10 p-3">
                <Bot className="h-6 w-6 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Configuration</h2>
                <p className="text-sm text-slate-400">
                  Choose a profile, provider, skills, and behavior layers.
                </p>
              </div>
            </div>

            {loading && !data ? (
              <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 text-slate-300">
                Loading configuration data...
              </div>
            ) : null}

            {data && (
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Support Wizard"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-indigo-500"
                  />
                </div>

                <SelectField
                  label="Base Profile"
                  value={selectedProfile}
                  onChange={setSelectedProfile}
                  placeholder="Select a profile"
                  options={data.agentProfiles.map((p) => ({
                    label: p.name,
                    value: p.id,
                  }))}
                />

                <SelectField
                  label="AI Provider"
                  value={selectedProvider}
                  onChange={setSelectedProvider}
                  placeholder="Select a provider"
                  options={PROVIDERS.map((provider) => ({
                    label: provider,
                    value: provider,
                  }))}
                />

                <SelectField
                  label="Add Skill"
                  defaultValue=""
                  onChange={handleSkillAdd}
                  placeholder="Select a skill"
                  options={data.skills.map((s) => ({
                    label: `${s.name} (${s.category})`,
                    value: s.id,
                  }))}
                />

                <SelectField
                  label="Add Personality Layer"
                  defaultValue=""
                  onChange={handleLayerAdd}
                  placeholder="Select a layer"
                  options={data.layers.map((l) => ({
                    label: `${l.name} (${l.type})`,
                    value: l.id,
                  }))}
                />

                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    onClick={handleSaveAgent}
                    className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 font-medium text-white transition hover:bg-emerald-400"
                  >
                    <Save className="h-4 w-4" />
                    Save Agent
                  </button>

                  <button
                    onClick={resetBuilder}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 font-medium text-slate-200 transition hover:bg-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right Panel */}
          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-500/10 p-3">
                <Cpu className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Live Agent Preview</h2>
                <p className="text-sm text-slate-400">
                  Reorder your stack with drag and drop.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <SummaryCard profile={profile} provider={selectedProvider} />
              <BuilderCanvas
                items={builderItems}
                onRemove={handleRemoveItem}
                onDragEnd={handleDragEnd}
              />
            </div>
          </section>
        </main>

        {savedAgents.length > 0 && (
          <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Saved Agents</h2>
                <p className="text-sm text-slate-400">
                  Reload or manage previously saved configurations.
                </p>
              </div>

              <button
                onClick={() => {
                  if (
                    confirm("Are you sure you want to clear all saved agents?")
                  ) {
                    setSavedAgents([]);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-red-500 px-4 py-3 font-medium text-white transition hover:bg-red-400"
              >
                <Trash2 className="h-4 w-4" />
                Clear All
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {savedAgents.map((agent, index) => (
                <SavedAgentCard
                  key={`${agent.name}-${index}`}
                  agent={agent}
                  index={index}
                  data={data}
                  onLoad={handleLoadAgent}
                  onDelete={handleDeleteAgent}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="bg-green-900 mx-auto flex flex-col items-center text-center py-6 rounded-lg shadow-md w-full max-w-xl">
        <ViewCV />
        <h2 className="font-semibold text-slate-300 text-xl mt-4 tracking-wide">
          View Candidate: Jakaria Ahmed's CV
        </h2>
      </div>
    </div>
  );
}

export default App;
