import { ConfigurationPanel } from "@/components/ConfigurationPanel";
import { PreviewPanel } from "@/components/PreviewPanel";
import { SavedAgentsList } from "@/components/SavedAgentsList";
import {
  AlertCircle,
  Clock,
  Cpu,
  FileText,
  Layers,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type {
  AgentData,
  AgentProfile,
  Layer,
  SavedAgent,
  Skill,
} from "./types";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Selection states
  const [selectedProfile, setSelectedProfile] = useState<string>("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  // Saving states
  const [agentName, setAgentName] = useState("");
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>(() => {
    const saved = localStorage.getItem("savedAgents");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved agents", e);
      }
    }
    return [];
  });
  const [selectedProvider, setSelectedProvider] = useState<string>("");

  const handleDeleteAgent = (indexToRemove: number) => {
    setSavedAgents((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      setSessionTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (agentName.trim()) {
      console.log(`[Analytics] User started working on agent: "${agentName}"`);
    }
  }, [agentName === "" ? null : agentName]);

  useEffect(() => {
    localStorage.setItem("savedAgents", JSON.stringify(savedAgents));
  }, [savedAgents]);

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
    } catch (err: unknown) {
      console.error("Error fetching data:", err);
      setError(
        err instanceof Error ? err.message : "Failed to fetch agent data",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  const profilesMap = useMemo(() => {
    if (!data) return {};
    return data.agentProfiles.reduce(
      (acc, p) => {
        acc[p.id] = p;
        return acc;
      },
      {} as Record<string, AgentProfile>,
    );
  }, [data]);

  const skillsMap = useMemo(() => {
    if (!data) return {};
    return data.skills.reduce(
      (acc, s) => {
        acc[s.id] = s;
        return acc;
      },
      {} as Record<string, Skill>,
    );
  }, [data]);

  const layersMap = useMemo(() => {
    if (!data) return {};
    return data.layers.reduce(
      (acc, l) => {
        acc[l.id] = l;
        return acc;
      },
      {} as Record<string, Layer>,
    );
  }, [data]);

  const handleLayerSelect = (layerId: string) => {
    setSelectedLayers((prev) =>
      prev.includes(layerId) ? prev : [...prev, layerId],
    );
  };

  const handleSkillSelect = (skillId: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skillId) ? prev : [...prev, skillId],
    );
  };

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      MySwal.fire({
        icon: "warning",
        title: "Missing Name",
        text: "Please enter a name for your agent.",
        confirmButtonColor: "#2563eb",
      });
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

    MySwal.fire({
      icon: "success",
      title: "Agent Saved!",
      text: `Agent "${newAgent.name}" has been successfully deployed to your laboratory.`,
      timer: 2000,
      showConfirmButton: false,
      timerProgressBar: true,
      toast: true,
      position: "top-end",
    });
  };

  const handleClearAll = () => {
    MySwal.fire({
      title: "Are you sure?",
      text: "This will permanently delete all your saved agents!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, purge all!",
    }).then((result) => {
      if (result.isConfirmed) {
        setSavedAgents([]);
        MySwal.fire({
          title: "Purged!",
          text: "Your laboratory has been cleared.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || "");
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || "");

    // Show SweetAlert modal with agent details
    MySwal.fire({
      title: `<span class="text-2xl font-black text-slate-800">${agent.name}</span>`,
      html: `
        <div class="text-left space-y-4 py-4">
          <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Architecture</p>
            <p class="text-sm font-bold text-slate-700">${profilesMap[agent.profileId]?.name || "Base Profile"}</p>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="p-3 bg-amber-50 rounded-xl border border-amber-100 flex flex-col items-center">
              <span class="text-sm font-black text-amber-700">${agent.skillIds?.length || 0} Skills</span>
            </div>
            <div class="p-3 bg-indigo-50 rounded-xl border border-indigo-100 flex flex-col items-center">
              <span class="text-sm font-black text-indigo-700">${agent.layerIds?.length || 0} Layers</span>
            </div>
          </div>
          <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <p class="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Engine</p>
            <p class="text-sm font-bold text-emerald-700">${agent.provider || "Standard"}</p>
          </div>
        </div>
      `,
      showCloseButton: true,
      confirmButtonText: "Close Laboratory",
      confirmButtonColor: "#2563eb",
      customClass: {
        popup: "rounded-3xl border-none shadow-2xl",
        confirmButton: "rounded-xl font-bold px-8 py-3",
      },
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col p-4 sm:p-8 font-sans antialiased">
      <header className="max-w-7xl mx-auto w-full mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
            <Cpu size={14} />
            AI Builder v2.0
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Build your <span className="text-blue-600">AI Agent</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-xl">
            Customize your AI's personality, capabilities, and underlying model
            in seconds.
          </p>
          <div className="pt-2">
            <a
              href="/resume_abdullah_raihan_shamil.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base bg-blue-600 text-white hover:bg-blue-700 h-10 px-5 rounded-xl gap-2 font-bold transition-all active:scale-95 shadow-md shadow-blue-200 inline-flex"
            >
              <FileText size={16} />
              Resume - Abdullah Raihan Shamil
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm self-start md:self-center">
          <button
            onClick={fetchAPI}
            disabled={loading}
            className="btn-base btn-outline-custom h-11 px-5 rounded-xl gap-2 font-bold transition-all active:scale-95 disabled:opacity-50"
          >
            <RotateCcw size={18} className={loading ? "animate-spin" : ""} />
            {loading ? "Refreshing..." : "Refresh Data"}
          </button>
          <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-50 rounded-xl border border-slate-100 shadow-inner">
            <Clock size={18} className="text-blue-500" />
            <span className="text-sm font-black text-slate-600 tabular-nums">
              {sessionTime}s
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-16 max-w-7xl mx-auto w-full">
        {/* Main Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Configuration Panel */}
          <section className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <Layers size={20} />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                Configuration
              </h2>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-700 animate-in fade-in slide-in-from-top-4">
                <AlertCircle className="mt-0.5 shrink-0" size={18} />
                <div>
                  <p className="font-bold text-sm">Update Failed</p>
                  <p className="text-xs opacity-80 mt-0.5">{error}</p>
                </div>
              </div>
            )}

            {loading && !data ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Loader2 className="animate-spin mb-4" size={40} />
                <p className="font-bold">Initializing environment...</p>
              </div>
            ) : data ? (
              <ConfigurationPanel
                data={data}
                selectedProfile={selectedProfile}
                setSelectedProfile={setSelectedProfile}
                onSkillSelect={handleSkillSelect}
                onLayerSelect={handleLayerSelect}
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                <AlertCircle className="mb-4 opacity-20" size={40} />
                <p className="font-medium">No data available.</p>
                <button
                  onClick={fetchAPI}
                  className="mt-4 text-blue-600 font-bold hover:underline"
                >
                  Try again
                </button>
              </div>
            )}
          </section>

          {/* Preview Panel */}
          <section className="lg:col-span-7 h-full">
            <PreviewPanel
              selectedProfileId={selectedProfile}
              profilesMap={profilesMap}
              selectedSkillIds={selectedSkills}
              skillsMap={skillsMap}
              onSkillRemove={(id) =>
                setSelectedSkills((prev) => prev.filter((sid) => sid !== id))
              }
              selectedLayerIds={selectedLayers}
              layersMap={layersMap}
              onLayerRemove={(id) =>
                setSelectedLayers((prev) => prev.filter((lid) => lid !== id))
              }
              selectedProvider={selectedProvider}
              agentName={agentName}
              setAgentName={setAgentName}
              onSave={handleSaveAgent}
            />
          </section>
        </div>

        {/* Saved Agents Section */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 pb-20">
          <SavedAgentsList
            savedAgents={savedAgents}
            onLoadAgent={handleLoadAgent}
            onDeleteAgent={handleDeleteAgent}
            onClearAll={handleClearAll}
            profilesMap={profilesMap}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
