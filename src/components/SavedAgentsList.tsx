import { type AgentProfile, type SavedAgent } from "@/types";
import { LayoutGrid, Trash2 } from "lucide-react";
import React from "react";
import { AgentCard } from "./AgentCard";

interface SavedAgentsListProps {
  savedAgents: SavedAgent[];
  onLoadAgent: (agent: SavedAgent) => void;
  onDeleteAgent: (index: number) => void;
  onClearAll: () => void;
  profilesMap: Record<string, AgentProfile>;
}

export const SavedAgentsList: React.FC<SavedAgentsListProps> = ({
  savedAgents,
  onLoadAgent,
  onDeleteAgent,
  onClearAll,
  profilesMap,
}) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-900 text-white rounded-xl shadow-lg shadow-slate-200">
              <LayoutGrid size={24} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Agent Laboratory
            </h2>
          </div>
          <p className="text-slate-500 font-medium pl-1">
            Your collection of pre-configured AI entities ready for deployment.
          </p>
        </div>

        {savedAgents.length > 0 && (
          <button
            onClick={onClearAll}
            className="btn-base btn-ghost-custom text-slate-400 hover:text-red-500 hover:bg-red-50 gap-2 h-11 px-6 font-black self-start sm:self-center group"
          >
            <Trash2
              size={18}
              className="group-hover:rotate-12 transition-transform"
            />
            Purge All
          </button>
        )}
      </div>

      {savedAgents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8 justify-items-center sm:justify-items-start">
          {savedAgents.map((agent, index) => (
            <AgentCard
              key={`${agent.name}-${index}`}
              agent={agent}
              onLoad={() => onLoadAgent(agent)}
              onDelete={() => onDeleteAgent(index)}
              profilesMap={profilesMap}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-slate-200 shadow-sm mb-6">
            <LayoutGrid size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-400">
            No agents in storage
          </h3>
          <p className="text-sm text-slate-400 mt-2 font-medium">
            Configure and save your first AI agent above.
          </p>
        </div>
      )}
    </div>
  );
};
