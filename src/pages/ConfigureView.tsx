import React, { useState } from "react";
import { useNavigate } from "react-router";
import SectionHeading from "../components/SectionHeading";
import { providerColors } from "../shared/providerColors";
import useAgentFetchDataStore from "../store/agentDataStore";
import type { TAgentState } from "../store/agentPreviewStore";
import useAgentPreviewStore from "../store/agentPreviewStore";

type TErrors = {
  selectedProfile?: boolean;
  selectedSkills?: boolean;
  selectedLayers?: boolean;
  selectedProvider?: boolean;
};

const EMPTY_STATE: TAgentState = {
  selectedProfile: "",
  selectedSkills: [],
  selectedLayers: [],
  selectedProvider: "",
};

const ConfigureView: React.FC = () => {
  const { agentState, setAgentState } = useAgentPreviewStore();
  const { agentFetchData, isLoading } = useAgentFetchDataStore();

  const [agent, setAgent] = useState<TAgentState>({
    selectedProfile: agentState?.selectedProfile || "",
    selectedSkills: agentState?.selectedSkills || [],
    selectedLayers: agentState?.selectedLayers || [],
    selectedProvider: agentState?.selectedProvider || "",
  });

  const [errors, setErrors] = useState<TErrors>({});

  const navigate = useNavigate();

  const isDirty =
    !!agent.selectedProfile ||
    agent.selectedSkills.length > 0 ||
    agent.selectedLayers.length > 0 ||
    !!agent.selectedProvider;

  const handleClearAll = () => {
    setAgent(EMPTY_STATE);
    setAgentState(null);
    setErrors({});
  };

  const validate = (): boolean => {
    const next: TErrors = {
      selectedProfile: !agent.selectedProfile,
      selectedSkills: agent.selectedSkills.length === 0,
      selectedLayers: agent.selectedLayers.length === 0,
      selectedProvider: !agent.selectedProvider,
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const handlePreview = () => {
    if (!validate()) return;
    setAgentState({ ...agent, agentName: agentState?.agentName ?? "" });
    navigate("preview");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <SectionHeading num="01" label="Configuration" />
        {isDirty && (
          <button
            onClick={handleClearAll}
            className="text-[10px] tracking-widest uppercase text-slate-600 hover:text-red-400 transition-colors"
          >
            ✕ Clear all
          </button>
        )}
      </div>

      {isLoading && (
        <div className="flex items-center gap-2 px-4 py-3 bg-violet-950/30 border border-violet-800/30 rounded-xl text-violet-400 text-xs animate-pulse">
          <span>◌</span> Fetching configuration data…
        </div>
      )}
      {!agentFetchData && (
        <p className="text-slate-600 text-xs italic">
          No configuration loaded.
        </p>
      )}

      {agentFetchData && (
        <div className="flex flex-col gap-4">
          {/* Profile */}
          <div
            className={`bg-[#0d1117] border rounded-xl p-4 hover:border-slate-700 transition-colors ${
              errors.selectedProfile ? "border-red-700/70" : "border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <label className="block text-[10px] tracking-widest uppercase text-violet-400">
                Base Profile
              </label>
              {errors.selectedProfile && (
                <span className="text-[9px] text-red-500 tracking-wide">
                  Required
                </span>
              )}
            </div>
            <select
              value={agent.selectedProfile}
              onChange={(e) => {
                setAgent((prev) => ({
                  ...prev,
                  selectedProfile: e.target.value,
                }));
                if (e.target.value)
                  setErrors((prev) => ({ ...prev, selectedProfile: false }));
              }}
              className={`w-full bg-[#070a0e] border text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-all ${
                errors.selectedProfile
                  ? "border-red-700/70 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/20"
              }`}
            >
              <option value="">— Select a Profile —</option>
              {agentFetchData.agentProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div
            className={`bg-[#0d1117] border rounded-xl p-4 hover:border-slate-700 transition-colors ${
              errors.selectedSkills ? "border-red-700/70" : "border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <label className="block text-[10px] tracking-widest uppercase text-cyan-400">
                Add Skill
              </label>
              <div className="flex items-center gap-3">
                {agent.selectedSkills.length > 0 && (
                  <button
                    onClick={() => {
                      setAgent((prev) => ({ ...prev, selectedSkills: [] }));
                      setErrors((e) => ({ ...e, selectedSkills: undefined }));
                    }}
                    className="text-[9px] tracking-widest uppercase text-slate-600 hover:text-red-400 transition-colors"
                  >
                    ✕ Clear
                  </button>
                )}
                {errors.selectedSkills && (
                  <span className="text-[9px] text-red-500 tracking-wide">
                    Select at least one
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {agentFetchData.skills.map((s) => {
                const active = agent.selectedSkills.includes(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      setAgent((prev) => {
                        const next = active
                          ? prev.selectedSkills.filter((id) => id !== s.id)
                          : [...prev.selectedSkills, s.id];
                        if (next.length > 0)
                          setErrors((e) => ({ ...e, selectedSkills: false }));
                        return { ...prev, selectedSkills: next };
                      });
                    }}
                    className={`py-2 px-2.5 text-[10px] tracking-wide rounded-lg border transition-all text-left leading-tight ${
                      active
                        ? "bg-cyan-950/40 border-cyan-700 text-cyan-300"
                        : errors.selectedSkills
                          ? "border-red-800/50 text-slate-500 hover:border-red-600/50 hover:text-slate-300"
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
          <div
            className={`bg-[#0d1117] border rounded-xl p-4 hover:border-slate-700 transition-colors ${
              errors.selectedLayers ? "border-red-700/70" : "border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <label className="block text-[10px] tracking-widest uppercase text-emerald-400">
                Personality Layer
              </label>
              <div className="flex items-center gap-3">
                {agent.selectedLayers.length > 0 && (
                  <button
                    onClick={() => {
                      setAgent((prev) => ({ ...prev, selectedLayers: [] }));
                      setErrors((e) => ({ ...e, selectedLayers: undefined }));
                    }}
                    className="text-[9px] tracking-widest uppercase text-slate-600 hover:text-red-400 transition-colors"
                  >
                    ✕ Clear
                  </button>
                )}
                {errors.selectedLayers && (
                  <span className="text-[9px] text-red-500 tracking-wide">
                    Select at least one
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {agentFetchData.layers.map((l) => {
                const active = agent.selectedLayers.includes(l.id);
                return (
                  <button
                    key={l.id}
                    onClick={() => {
                      setAgent((prev) => {
                        const next = active
                          ? prev.selectedLayers.filter((id) => id !== l.id)
                          : [...prev.selectedLayers, l.id];
                        if (next.length > 0)
                          setErrors((e) => ({ ...e, selectedLayers: false }));
                        return { ...prev, selectedLayers: next };
                      });
                    }}
                    className={`py-2 px-2.5 text-[10px] tracking-wide rounded-lg border transition-all text-left leading-tight ${
                      active
                        ? "bg-emerald-950/40 border-emerald-700 text-emerald-300"
                        : errors.selectedLayers
                          ? "border-red-800/50 text-slate-500 hover:border-red-600/50 hover:text-slate-300"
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
          <div
            className={`bg-[#0d1117] border rounded-xl p-4 hover:border-slate-700 transition-colors ${
              errors.selectedProvider ? "border-red-700/70" : "border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <label className="block text-[10px] tracking-widest uppercase text-orange-400">
                AI Provider
              </label>
              <div className="flex items-center gap-3">
                {agent.selectedProvider && (
                  <button
                    onClick={() => {
                      setAgent((prev) => ({ ...prev, selectedProvider: "" }));
                      setErrors((e) => ({ ...e, selectedProvider: undefined }));
                    }}
                    className="text-[9px] tracking-widest uppercase text-slate-600 hover:text-red-400 transition-colors"
                  >
                    ✕ Clear
                  </button>
                )}
                {errors.selectedProvider && (
                  <span className="text-[9px] text-red-500 tracking-wide">
                    Required
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {Object.keys(providerColors).map((provider) => {
                const c = providerColors[provider];
                const active = agent.selectedProvider === provider;
                return (
                  <button
                    key={provider}
                    onClick={() => {
                      setAgent((prev) => ({
                        ...prev,
                        selectedProvider: active ? "" : provider,
                      }));
                      if (!active)
                        setErrors((e) => ({ ...e, selectedProvider: false }));
                    }}
                    className={`py-2 px-1 text-[10px] tracking-wide rounded-lg border transition-all ${
                      active
                        ? `${c.bg} ${c.border} ${c.text}`
                        : errors.selectedProvider
                          ? "border-red-800/50 text-slate-500 hover:border-red-600/50 hover:text-slate-300"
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
            onClick={handlePreview}
            className="w-full py-3 text-xs tracking-widest uppercase border border-violet-700/60 text-violet-400 hover:bg-violet-900/30 rounded-xl transition-all"
          >
            View Preview →
          </button>
        </div>
      )}
    </div>
  );
};

export default ConfigureView;
