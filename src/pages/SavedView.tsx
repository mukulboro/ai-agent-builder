import React from "react";
import { useNavigate } from "react-router";
import SectionHeading from "../components/SectionHeading";
import { providerColors } from "../shared/providerColors";
import useAgentFetchDataStore from "../store/agentDataStore";
import useAgentPreviewStore from "../store/agentPreviewStore";
import useSavedAgentStore from "../store/savedAgentStore";

const SavedView: React.FC = () => {
  const { savedAgents, removeSavedAgent, clearAllSavedAgents } =
    useSavedAgentStore();
  const { agentFetchData } = useAgentFetchDataStore();
  const { setAgentState } = useAgentPreviewStore();

  const navigate = useNavigate();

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
            onClick={() => navigate("/")}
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
                  clearAllSavedAgents();
                }
              }}
              className="text-[10px] tracking-widest uppercase text-red-700 hover:text-red-400 px-3 py-1.5 border border-red-900/50 hover:border-red-700 rounded-lg transition-all"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedAgents.map((agent, idx) => {
              const c = agent.provider ? providerColors[agent.provider] : null;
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
                        {agentFetchData?.agentProfiles.find(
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
                      onClick={() => {
                        setAgentState({
                          agentName: agent.name,
                          selectedLayers: agent.layerIds,
                          selectedProfile: agent.profileId,
                          selectedSkills: agent.skillIds,
                          selectedProvider: agent.provider || "",
                        });
                        navigate("/");
                      }}
                      className="flex-1 py-1.5 text-[10px] tracking-widest uppercase bg-slate-800 hover:bg-violet-900/40 text-slate-300 hover:text-violet-300 border border-slate-700 hover:border-violet-700 rounded-lg transition-all"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => removeSavedAgent(agent)}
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
};

export default SavedView;
