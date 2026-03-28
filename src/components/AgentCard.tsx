import { type AgentProfile, type SavedAgent } from "@/types";
import { Cpu, ExternalLink, Layers, Trash2, Zap } from "lucide-react";
import React from "react";

interface AgentCardProps {
  agent: SavedAgent;
  onLoad: () => void;
  onDelete: () => void;
  profilesMap: Record<string, AgentProfile>;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  agent,
  onLoad,
  onDelete,
  profilesMap,
}) => {
  return (
    <div className="card w-full sm:w-[320px] bg-white group hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-1">
            <h3 className="font-black text-xl text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">
              {agent.name}
            </h3>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Cpu size={12} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {agent.provider || "Standard Engine"}
              </span>
            </div>
          </div>
          <button
            onClick={onLoad}
            className="p-2 bg-slate-50 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-all hover:scale-110 active:scale-95"
            title="View Agent Details"
          >
            <ExternalLink size={18} />
          </button>
        </div>

        <div className="space-y-4 flex-1">
          <div className="p-3 bg-slate-50/50 rounded-xl border border-slate-100 group-hover:bg-white group-hover:border-blue-100 transition-all">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
              Architecture
            </p>
            <p className="text-sm font-bold text-slate-600 truncate">
              {profilesMap[agent.profileId]?.name || "Base Neural Profile"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/50 flex flex-col items-center justify-center">
              <Zap size={16} className="text-amber-500 mb-1" />
              <span className="text-sm font-black text-amber-700">
                {agent.skillIds?.length || 0}
              </span>
              <span className="text-[9px] font-black text-amber-600/60 uppercase tracking-tighter">
                Skills
              </span>
            </div>
            <div className="p-3 bg-indigo-50/30 rounded-xl border border-indigo-100/50 flex flex-col items-center justify-center">
              <Layers size={16} className="text-indigo-500 mb-1" />
              <span className="text-sm font-black text-indigo-700">
                {agent.layerIds?.length || 0}
              </span>
              <span className="text-[9px] font-black text-indigo-600/60 uppercase tracking-tighter">
                Layers
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-6 pt-6 border-t border-slate-50">
          <button
            onClick={onDelete}
            className="btn-base btn-ghost-custom h-10 w-10 p-0 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Delete Agent"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
