import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import SectionHeading from "../components/SectionHeading";
import { providerColors } from "../shared/providerColors";
import useAgentFetchDataStore from "../store/agentDataStore";
import useAgentPreviewStore from "../store/agentPreviewStore";
import useSavedAgentStore from "../store/savedAgentStore";

const PreviewView: React.FC = () => {
  const { agentState, setAgentState } = useAgentPreviewStore();
  const { agentFetchData } = useAgentFetchDataStore();
  const { addSavedAgent } = useSavedAgentStore();

  const navigate = useNavigate();

  const [agentName, setAgentName] = React.useState(agentState?.agentName ?? "");
  const [nameError, setNameError] = React.useState(false);

  const [isClickHandleSaveAgent, setIsClickHandleSaveAgent] =
    useState<boolean>(false);

  const isDirty =
    agentState &&
    (!!agentState.selectedProfile ||
      agentState.selectedSkills.length > 0 ||
      agentState.selectedLayers.length > 0 ||
      !!agentState.selectedProvider);

  const handleClearAll = () => {
    setAgentState(null);
  };

  useEffect(() => {
    if (!agentState && !isClickHandleSaveAgent) navigate("/");
  }, [agentState, isClickHandleSaveAgent, navigate]);

  const handleSaveAgent = useCallback(() => {
    if (!agentState) return;

    if (!agentName.trim()) {
      setNameError(true);
      return;
    }

    setIsClickHandleSaveAgent(true);

    addSavedAgent({
      name: agentName.trim(),
      profileId: agentState.selectedProfile,
      skillIds: agentState.selectedSkills,
      layerIds: agentState.selectedLayers,
      provider: agentState.selectedProvider,
    });

    setAgentState(null);
    navigate("/saved");
  }, [agentState, agentName, addSavedAgent, setAgentState, navigate]);

  if (agentState)
    return (
      <div className="flex flex-col gap-5">
        <SectionHeading num="02" label="Agent Preview" />
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="text-[10px] tracking-widest uppercase text-slate-500 hover:text-slate-300 transition-colors"
          >
            ← Edit Configuration
          </button>
          {isDirty && (
            <button
              onClick={handleClearAll}
              className="text-[10px] tracking-widest uppercase text-slate-600 hover:text-red-400 transition-colors"
            >
              ✕ Clear all
            </button>
          )}
        </div>
        <div className="bg-[#0d1117] border border-slate-800 rounded-xl p-5 flex flex-col gap-5">
          {/* Profile */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-violet-400 mb-2">
              Profile
            </p>
            {agentState.selectedProfile && agentFetchData ? (
              <div className="bg-violet-950/20 border border-violet-800/30 rounded-lg px-3 py-2.5">
                <p className="text-sm text-violet-200 font-semibold">
                  {
                    agentFetchData.agentProfiles.find(
                      (p) => p.id === agentState.selectedProfile,
                    )?.name
                  }
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {
                    agentFetchData.agentProfiles.find(
                      (p) => p.id === agentState.selectedProfile,
                    )?.description
                  }
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-600 italic">
                No profile selected
              </p>
            )}
          </div>

          {/* Skills */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-cyan-400 mb-2">
              Skills{" "}
              <span className="text-slate-600 normal-case">
                ({agentState.selectedSkills.length})
              </span>
            </p>
            {agentState.selectedSkills.length > 0 && agentFetchData ? (
              <div className="flex flex-wrap gap-2">
                {agentState.selectedSkills.map((id) => {
                  const s = agentFetchData.skills.find((x) => x.id === id);
                  return (
                    <span
                      key={id}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-cyan-950/30 border border-cyan-800/40 rounded-full text-xs text-cyan-300"
                    >
                      {s?.name}
                      <button
                        onClick={() => {
                          if (agentState.selectedSkills.length > 1)
                            setAgentState({
                              ...agentState,
                              selectedSkills: agentState.selectedSkills.filter(
                                (x) => x !== id,
                              ),
                            });
                        }}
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

          {/* Layers */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-emerald-400 mb-2">
              Layers{" "}
              <span className="text-slate-600 normal-case">
                ({agentState.selectedLayers.length})
              </span>
            </p>
            {agentState.selectedLayers.length > 0 && agentFetchData ? (
              <div className="flex flex-wrap gap-2">
                {agentState.selectedLayers.map((id) => {
                  const l = agentFetchData.layers.find((x) => x.id === id);
                  return (
                    <span
                      key={id}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-950/30 border border-emerald-800/40 rounded-full text-xs text-emerald-300"
                    >
                      {l?.name}
                      <button
                        onClick={() => {
                          if (agentState.selectedLayers.length > 1)
                            setAgentState({
                              ...agentState,
                              selectedLayers: agentState.selectedLayers.filter(
                                (x) => x !== id,
                              ),
                            });
                        }}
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

          {/* Provider */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-orange-400 mb-2">
              Provider
            </p>
            {agentState.selectedProvider ? (
              <span
                className={`text-sm font-semibold ${providerColors[agentState.selectedProvider]?.text ?? "text-slate-300"}`}
              >
                ◆ {agentState.selectedProvider}
              </span>
            ) : (
              <p className="text-xs text-slate-600 italic">
                No provider selected
              </p>
            )}
          </div>

          {/* Save */}
          <div className="border-t border-slate-800 pt-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] tracking-widest uppercase text-slate-400">
                Save Agent
              </p>
              {nameError && (
                <span className="text-[9px] text-red-500 tracking-wide">
                  Required
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter agent name…"
                value={agentName}
                onChange={(e) => {
                  setAgentName(e.target.value);
                  if (e.target.value.trim()) setNameError(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSaveAgent()}
                className={`flex-1 min-w-0 bg-[#070a0e] border text-slate-300 text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 placeholder-slate-600 transition-all ${
                  nameError
                    ? "border-red-700/70 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-700 focus:border-violet-500 focus:ring-violet-500/20"
                }`}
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
};

export default PreviewView;
