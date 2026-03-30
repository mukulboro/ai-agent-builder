import { useState, useEffect, useRef } from "react";
import type { AgentData, SavedAgent } from "./shared/types";

type ActiveView = "configure" | "preview" | "saved";

const NAV_ITEMS: { id: ActiveView; label: string; icon: string }[] = [
  { id: "configure", label: "Configure", icon: "⚙" },
  { id: "preview", label: "Preview", icon: "◈" },
  { id: "saved", label: "Saved Agents", icon: "◉" },
];

const providerColors: Record<
  string,
  { text: string; bg: string; border: string }
> = {
  Gemini: {
    text: "text-blue-400",
    bg: "bg-blue-950/40",
    border: "border-blue-700",
  },
  ChatGPT: {
    text: "text-emerald-400",
    bg: "bg-emerald-950/40",
    border: "border-emerald-700",
  },
  Kimi: {
    text: "text-purple-400",
    bg: "bg-purple-950/40",
    border: "border-purple-700",
  },
  Claude: {
    text: "text-orange-400",
    bg: "bg-orange-950/40",
    border: "border-orange-700",
  },
  DeepSeek: {
    text: "text-cyan-400",
    bg: "bg-cyan-950/40",
    border: "border-cyan-700",
  },
};

function SectionHeading({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-[10px] text-slate-600 tracking-widest uppercase tabular-nums">
        {num}
      </span>
      <h2 className="text-[10px] font-semibold tracking-widest uppercase text-slate-400 whitespace-nowrap">
        {label}
      </h2>
      <div className="flex-1 border-t border-slate-800" />
    </div>
  );
}

export default function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProfile, setSelectedProfile] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [agentName, setAgentName] = useState("");
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  const [selectedProvider, setSelectedProvider] = useState("");
  const [sessionTime, setSessionTime] = useState(0);
  const [activeView, setActiveView] = useState<ActiveView>("configure");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setSessionTime((p) => p + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("savedAgents");
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to parse saved agents:", error);
      }
    }
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      console.log(
        agentName
          ? `[Heartbeat] Working on: "${agentName}"`
          : "[Heartbeat] Unnamed draft…",
      );
    }, 8000);
    return () => clearInterval(t);
  }, [agentName]);

  const fetchAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, Math.random() * 2000 + 1000));
      const res = await fetch("/data.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setData(await res.json());
    } catch (error) {
      if (error instanceof Error) setError(error.message || "Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  // const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const v = e.target.value
  //   if (v && !selectedSkills.includes(v)) setSelectedSkills(p => [...p, v])
  //   e.target.value = ''; fetchAPI()
  // }
  // const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const v = e.target.value
  //   if (v && !selectedLayers.includes(v)) setSelectedLayers(p => [...p, v])
  //   e.target.value = ''; fetchAPI()
  // }
  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      alert("Enter an agent name.");
      return;
    }
    const agent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    };
    const next = [...savedAgents, agent];
    setSavedAgents(next);
    localStorage.setItem("savedAgents", JSON.stringify(next));
    setAgentName("");
    alert(`"${agent.name}" saved!`);
  };
  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || "");
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || "");
    setActiveView("configure");
    setSidebarOpen(false);
  };
  const handleDeleteAgent = (i: number) => {
    const next = savedAgents.filter((_, idx) => idx !== i);
    setSavedAgents(next);
    localStorage.setItem("savedAgents", JSON.stringify(next));
  };

  const fmt = (s: number) =>
    `${Math.floor(s / 60)
      .toString()
      .padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const navigate = (view: ActiveView) => {
    setActiveView(view);
    setSidebarOpen(false);
  };

  // ── Sidebar Nav content (reused for desktop & mobile drawer) ──────────────
  function SidebarContent() {
    return (
      <div className="flex flex-col h-full p-3">
        {/* Logo */}
        <div className="flex items-center gap-2 px-2 py-3 mb-3 border-b border-slate-800">
          <span className="text-violet-400 text-xl">⬡</span>
          <div>
            <p className="text-[10px] tracking-widest uppercase text-slate-300 font-semibold leading-none">
              Agent Builder
            </p>
            <p className="text-[10px] text-violet-500 tracking-wider">Studio</p>
          </div>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ id, label, icon }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all ${
                  active
                    ? "bg-violet-900/40 text-violet-300 border border-violet-700/50"
                    : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                }`}
              >
                <span
                  className={`text-base ${active ? "text-violet-400" : "text-slate-700"}`}
                >
                  {icon}
                </span>
                <span className="tracking-wide flex-1">{label}</span>
                {id === "saved" && savedAgents.length > 0 && (
                  <span className="text-[10px] bg-violet-800/70 text-violet-300 px-1.5 py-0.5 rounded-full tabular-nums">
                    {savedAgents.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-4" />

        {/* Status summary */}
        <div className="flex flex-col gap-2 px-2 text-[10px]">
          <div className="flex justify-between text-slate-600">
            <span className="uppercase tracking-widest">Profile</span>
            <span className="text-slate-400 truncate max-w-24 text-right">
              {selectedProfile && data
                ? data.agentProfiles.find((p) => p.id === selectedProfile)?.name
                : "—"}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span className="uppercase tracking-widest">Skills</span>
            <span className="text-cyan-500 tabular-nums">
              {selectedSkills.length}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span className="uppercase tracking-widest">Layers</span>
            <span className="text-emerald-500 tabular-nums">
              {selectedLayers.length}
            </span>
          </div>
          {selectedProvider && (
            <div className="flex justify-between text-slate-600">
              <span className="uppercase tracking-widest">Provider</span>
              <span className={providerColors[selectedProvider]?.text}>
                {selectedProvider}
              </span>
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="mt-auto pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2 px-2 text-[10px] text-slate-600 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span className="uppercase tracking-widest">Session</span>
            <span className="ml-auto text-emerald-500 tabular-nums font-semibold">
              {fmt(sessionTime)}
            </span>
          </div>
          <button
            onClick={fetchAPI}
            disabled={loading}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-[10px] tracking-widest uppercase border border-slate-700 text-slate-500 hover:text-violet-400 hover:border-violet-700 rounded-lg transition-all disabled:opacity-30"
          >
            {loading ? (
              <>
                <svg
                  className="w-3 h-3 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Syncing…
              </>
            ) : (
              "↺ Reload Config"
            )}
          </button>
        </div>
      </div>
    );
  }

  // ── Configure view ────────────────────────────────────────────────────────
  function ConfigureView() {
    return (
      <div className="flex flex-col gap-5">
        <SectionHeading num="01" label="Configuration" />
        {error && (
          <div className="flex items-center gap-2 px-4 py-3 bg-red-950/60 border border-red-800/50 rounded-xl text-red-400 text-xs">
            <span>⚠</span>
            {error}
          </div>
        )}
        {loading && (
          <div className="flex items-center gap-2 px-4 py-3 bg-violet-950/30 border border-violet-800/30 rounded-xl text-violet-400 text-xs animate-pulse">
            <span>◌</span> Fetching configuration data…
          </div>
        )}
        {!data && !loading && !error && (
          <p className="text-slate-600 text-xs italic">
            No configuration loaded.
          </p>
        )}

        {data && (
          <div className="flex flex-col gap-4">
            {/* Profile */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
              <label className="block text-[10px] tracking-widest uppercase text-violet-400 mb-2">
                Base Profile
              </label>
              <select
                value={selectedProfile}
                onChange={(e) => {
                  setSelectedProfile(e.target.value);
                  fetchAPI();
                }}
                className="w-full bg-[#070a0e] border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/20 appearance-none cursor-pointer transition-all"
              >
                <option value="">— Select a Profile —</option>
                {data.agentProfiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Skills */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
              <label className="block text-[10px] tracking-widest uppercase text-cyan-400 mb-3">
                Add Skill
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {data.skills.map((s) => {
                  const active = selectedSkills.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelectedSkills((prev) =>
                          active
                            ? prev.filter((id) => id !== s.id)
                            : [...prev, s.id],
                        );
                      }}
                      className={`py-2 px-2.5 text-[10px] tracking-wide rounded-lg border transition-all text-left leading-tight ${
                        active
                          ? "bg-cyan-950/40 border-cyan-700 text-cyan-300"
                          : "border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                      }`}
                    >
                      <span className="block truncate">{s.name}</span>
                      <span
                        className={`block text-[9px] mt-0.5 ${active ? "text-cyan-600" : "text-slate-700"}`}
                      >
                        {s.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layers */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
              <label className="block text-[10px] tracking-widest uppercase text-emerald-400 mb-3">
                Personality Layer
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {data.layers.map((l) => {
                  const active = selectedLayers.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => {
                        setSelectedLayers((prev) =>
                          active
                            ? prev.filter((id) => id !== l.id)
                            : [...prev, l.id],
                        );
                      }}
                      className={`py-2 px-2.5 text-[10px] tracking-wide rounded-lg border transition-all text-left leading-tight ${
                        active
                          ? "bg-emerald-950/40 border-emerald-700 text-emerald-300"
                          : "border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                      }`}
                    >
                      <span className="block truncate">{l.name}</span>
                      <span
                        className={`block text-[9px] mt-0.5 ${active ? "text-emerald-600" : "text-slate-700"}`}
                      >
                        {l.type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Provider */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
              <label className="block text-[10px] tracking-widest uppercase text-orange-400 mb-3">
                AI Provider
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {Object.keys(providerColors).map((provider) => {
                  const c = providerColors[provider];
                  const active = selectedProvider === provider;
                  return (
                    <button
                      key={provider}
                      onClick={() =>
                        setSelectedProvider(active ? "" : provider)
                      }
                      className={`py-2 px-1 text-[10px] tracking-wide rounded-lg border transition-all ${
                        active
                          ? `${c.bg} ${c.border} ${c.text}`
                          : "border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {provider}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => navigate("preview")}
              className="w-full py-3 text-xs tracking-widest uppercase border border-violet-700/60 text-violet-400 hover:bg-violet-900/30 rounded-xl transition-all"
            >
              View Preview →
            </button>
          </div>
        )}
      </div>
    );
  }

  // ── Preview view ──────────────────────────────────────────────────────────
  function PreviewView() {
    return (
      <div className="flex flex-col gap-5">
        <SectionHeading num="02" label="Agent Preview" />
        <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-5 flex flex-col gap-5">
          <div>
            <p className="text-[10px] tracking-widest uppercase text-violet-400 mb-2">
              Profile
            </p>
            {selectedProfile && data ? (
              <div className="bg-violet-950/20 border border-violet-800/30 rounded-lg px-3 py-2.5">
                <p className="text-sm text-violet-200 font-semibold">
                  {
                    data.agentProfiles.find((p) => p.id === selectedProfile)
                      ?.name
                  }
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {
                    data.agentProfiles.find((p) => p.id === selectedProfile)
                      ?.description
                  }
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">
                No profile selected
              </p>
            )}
          </div>

          <div>
            <p className="text-[10px] tracking-widest uppercase text-cyan-400 mb-2">
              Skills{" "}
              <span className="text-slate-600 normal-case">
                ({selectedSkills.length})
              </span>
            </p>
            {selectedSkills.length > 0 && data ? (
              <div className="flex flex-wrap gap-2">
                {selectedSkills.map((id) => {
                  const s = data.skills.find((x) => x.id === id);
                  return (
                    <span
                      key={id}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-cyan-950/30 border border-cyan-800/40 rounded-full text-xs text-cyan-300"
                    >
                      {s?.name}
                      <button
                        onClick={() =>
                          setSelectedSkills(
                            selectedSkills.filter((x) => x !== id),
                          )
                        }
                        className="text-cyan-600 hover:text-red-400 transition-colors leading-none"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">No skills added</p>
            )}
          </div>

          <div>
            <p className="text-[10px] tracking-widest uppercase text-emerald-400 mb-2">
              Layers{" "}
              <span className="text-slate-600 normal-case">
                ({selectedLayers.length})
              </span>
            </p>
            {selectedLayers.length > 0 && data ? (
              <div className="flex flex-wrap gap-2">
                {selectedLayers.map((id) => {
                  const l = data.layers.find((x) => x.id === id);
                  return (
                    <span
                      key={id}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-950/30 border border-emerald-800/40 rounded-full text-xs text-emerald-300"
                    >
                      {l?.name}
                      <button
                        onClick={() =>
                          setSelectedLayers(
                            selectedLayers.filter((x) => x !== id),
                          )
                        }
                        className="text-emerald-600 hover:text-red-400 transition-colors leading-none"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">No layers added</p>
            )}
          </div>

          <div>
            <p className="text-[10px] tracking-widest uppercase text-orange-400 mb-2">
              Provider
            </p>
            {selectedProvider ? (
              <span
                className={`text-sm font-semibold ${providerColors[selectedProvider]?.text ?? "text-slate-300"}`}
              >
                ◆ {selectedProvider}
              </span>
            ) : (
              <p className="text-xs text-slate-600 italic">
                No provider selected
              </p>
            )}
          </div>

          <div className="border-t border-slate-800 pt-4">
            <p className="text-[10px] tracking-widest uppercase text-slate-400 mb-2">
              Save Agent
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter agent name…"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveAgent()}
                className="flex-1 min-w-0 bg-[#070a0e] border border-slate-700 text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-violet-500 placeholder-slate-600 transition-all"
              />
              <button
                onClick={handleSaveAgent}
                className="shrink-0 px-4 py-2.5 bg-violet-700 hover:bg-violet-600 text-white text-xs tracking-widest uppercase rounded-lg transition-colors font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Saved agents view ─────────────────────────────────────────────────────
  function SavedView() {
    return (
      <div className="flex flex-col gap-5">
        <SectionHeading num="03" label="Saved Agents" />
        {savedAgents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-700">
            <span className="text-4xl mb-3">◉</span>
            <p className="text-xs tracking-widest uppercase">
              No agents saved yet
            </p>
            <button
              onClick={() => navigate("preview")}
              className="mt-4 text-[10px] text-violet-600 hover:text-violet-400 tracking-widest uppercase transition-colors"
            >
              ← Build one now
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  if (confirm("Clear all?")) {
                    setSavedAgents([]);
                    localStorage.removeItem("savedAgents");
                  }
                }}
                className="text-[10px] tracking-widest uppercase text-red-700 hover:text-red-400 px-3 py-1.5 border border-red-900/50 hover:border-red-700 rounded-lg transition-all"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedAgents.map((agent, idx) => {
                const c = agent.provider
                  ? providerColors[agent.provider]
                  : null;
                return (
                  <div
                    key={idx}
                    className="bg-[#0d1117] border border-slate-800 rounded-xl p-4 flex flex-col gap-3 hover:border-slate-600 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-100 truncate">
                        {agent.name}
                      </h3>
                      {agent.provider && c && (
                        <span
                          className={`text-[10px] font-semibold shrink-0 ${c.text}`}
                        >
                          {agent.provider}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1.5 text-xs">
                      <div className="flex justify-between text-slate-500">
                        <span>Profile</span>
                        <span className="text-slate-300 truncate max-w-36 text-right">
                          {data?.agentProfiles.find(
                            (p) => p.id === agent.profileId,
                          )?.name || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Skills</span>
                        <span className="text-cyan-400 tabular-nums">
                          {agent.skillIds?.length || 0}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Layers</span>
                        <span className="text-emerald-400 tabular-nums">
                          {agent.layerIds?.length || 0}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-slate-800">
                      <button
                        onClick={() => handleLoadAgent(agent)}
                        className="flex-1 py-1.5 text-[10px] tracking-widest uppercase bg-slate-800 hover:bg-violet-900/40 text-slate-300 hover:text-violet-300 border border-slate-700 hover:border-violet-700 rounded-lg transition-all"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDeleteAgent(idx)}
                        className="py-1.5 px-3 text-[10px] text-red-700 hover:text-red-400 border border-red-900/40 hover:border-red-700 rounded-lg transition-all"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  }

  // ── Root layout ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-200 font-mono flex flex-col">
      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0d1117] border-b border-slate-800 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-violet-400">⬡</span>
          <span className="text-xs tracking-widest uppercase font-semibold text-slate-200">
            Agent <span className="text-violet-500">Studio</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span className="text-emerald-500 tabular-nums">
              {fmt(sessionTime)}
            </span>
          </div>
          {/* Hamburger */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col justify-center gap-1 w-8 h-8 items-center rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Open navigation menu"
          >
            <span className="w-4 h-0.5 bg-slate-400 block rounded-full" />
            <span className="w-4 h-0.5 bg-slate-400 block rounded-full" />
            <span className="w-3 h-0.5 bg-slate-400 block rounded-full" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 xl:w-64 shrink-0 bg-[#0d1117] border-r border-slate-800 sticky top-0 h-screen overflow-y-auto">
          <SidebarContent />
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            {/* Drawer panel */}
            <div className="relative w-64 max-w-[82vw] bg-[#0d1117] border-r border-slate-800 h-full z-10 shadow-2xl flex flex-col">
              {/* Drawer header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <span className="text-[10px] tracking-widest uppercase text-slate-500">
                  Navigation
                </span>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="text-slate-500 hover:text-slate-200 text-xl leading-none transition-colors"
                  aria-label="Close menu"
                >
                  ×
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarContent />
              </div>
            </div>
          </div>
        )}

        {/* Main content area */}
        <main className="flex-1 min-w-0 flex flex-col overflow-y-auto">
          {/* Desktop breadcrumb bar */}
          <div className="hidden lg:flex sticky top-0 z-30 bg-[#0a0c10]/90 backdrop-blur-sm border-b border-slate-800/60 px-8 py-3 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <span className="text-[10px] text-slate-600 tracking-widest uppercase">
                Studio
              </span>
              <span className="text-slate-700 mx-1">›</span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase">
                {NAV_ITEMS.find((n) => n.id === activeView)?.label}
              </span>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-slate-600 tabular-nums">
              <span className="uppercase tracking-widest truncate max-w-32">
                {selectedProfile && data
                  ? data.agentProfiles.find((p) => p.id === selectedProfile)
                      ?.name
                  : "No profile"}
              </span>
              <span className="text-slate-800">·</span>
              <span className="text-cyan-700">
                {selectedSkills.length} skills
              </span>
              <span className="text-slate-800">·</span>
              <span className="text-emerald-700">
                {selectedLayers.length} layers
              </span>
            </div>
          </div>

          {/* Page content */}
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl w-full mx-auto flex-1">
            {activeView === "configure" && <ConfigureView />}
            {activeView === "preview" && <PreviewView />}
            {activeView === "saved" && <SavedView />}
          </div>

          {/* Mobile bottom tab bar */}
          <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0d1117]/95 backdrop-blur-sm border-t border-slate-800 flex">
            {NAV_ITEMS.map(({ id, label, icon }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveView(id)}
                  className={`relative flex-1 flex flex-col items-center gap-1 py-3 transition-all ${
                    active
                      ? "text-violet-400"
                      : "text-slate-600 hover:text-slate-400"
                  }`}
                >
                  <span
                    className={`text-lg leading-none ${active ? "text-violet-400" : "text-slate-700"}`}
                  >
                    {icon}
                  </span>
                  <span className="text-[9px] tracking-widest uppercase">
                    {label}
                  </span>
                  {id === "saved" && savedAgents.length > 0 && (
                    <span className="absolute top-2 right-1/4 text-[8px] bg-violet-700 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center tabular-nums">
                      {savedAgents.length}
                    </span>
                  )}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-violet-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Spacer so content isn't hidden behind mobile tab bar */}
          <div className="lg:hidden h-20 shrink-0" />
        </main>
      </div>

      {/* Desktop footer */}
      <footer className="hidden lg:flex border-t border-slate-900 px-8 py-3 items-center justify-between text-[10px] text-slate-700 tracking-widest uppercase">
        <span>Agent Builder Studio</span>
        <span className="tabular-nums">{new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}
