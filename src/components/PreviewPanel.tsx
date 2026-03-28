import { type AgentProfile, type Layer, type Skill } from "@/types";
import { Globe, Layers, Layout, Save, User, X, Zap } from "lucide-react";
import React from "react";

interface PreviewPanelProps {
  selectedProfileId: string;
  profilesMap: Record<string, AgentProfile>;
  selectedSkillIds: string[];
  skillsMap: Record<string, Skill>;
  onSkillRemove: (id: string) => void;
  selectedLayerIds: string[];
  layersMap: Record<string, Layer>;
  onLayerRemove: (id: string) => void;
  selectedProvider: string;
  agentName: string;
  setAgentName: (name: string) => void;
  onSave: () => void;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  selectedProfileId,
  profilesMap,
  selectedSkillIds,
  skillsMap,
  onSkillRemove,
  selectedLayerIds,
  layersMap,
  onLayerRemove,
  selectedProvider,
  agentName,
  setAgentName,
  onSave,
}) => {
  const selectedProfile = profilesMap[selectedProfileId];

  return (
    <div className="card h-full flex flex-col bg-white border-slate-200 shadow-xl shadow-slate-200/50 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 text-white rounded-lg shadow-md shadow-blue-600/20">
            <Layout size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">
            Agent Preview
          </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
        <section>
          <div className="flex items-center gap-2 mb-4">
            <User size={14} className="text-slate-400" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Base Identity
            </h3>
          </div>
          {selectedProfile ? (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100/50 p-5 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <User size={48} />
              </div>
              <p className="font-black text-blue-700 text-lg">
                {selectedProfile.name}
              </p>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed font-medium">
                {selectedProfile.description}
              </p>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-100 p-6 rounded-2xl flex flex-col items-center justify-center text-slate-400">
              <User size={24} className="opacity-20 mb-2" />
              <p className="text-sm italic font-medium">
                Choose a base profile...
              </p>
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={14} className="text-slate-400" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Capabilities
            </h3>
          </div>
          {selectedSkillIds.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {selectedSkillIds.map((id) => (
                <span
                  key={id}
                  className="inline-flex items-center gap-2 pl-4 pr-2 py-2 bg-white text-slate-700 text-sm font-bold rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all hover:-translate-y-0.5 group/skill"
                >
                  {skillsMap[id]?.name}
                  <button
                    onClick={() => onSkillRemove(id)}
                    className="p-1 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"
                    title={`Remove ${skillsMap[id]?.name}`}
                    aria-label={`Remove ${skillsMap[id]?.name}`}
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 italic font-medium pl-1">
              No skills added yet.
            </p>
          )}
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <Layers size={14} className="text-slate-400" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Personality Layers
            </h3>
          </div>
          {selectedLayerIds.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {selectedLayerIds.map((id) => (
                <span
                  key={id}
                  className="inline-flex items-center gap-2 pl-4 pr-2 py-2 bg-indigo-50/50 text-indigo-700 text-sm font-bold rounded-xl border border-indigo-100 shadow-sm hover:border-indigo-300 transition-all hover:-translate-y-0.5 group/layer"
                >
                  {layersMap[id]?.name}
                  <button
                    onClick={() => onLayerRemove(id)}
                    className="p-1 hover:bg-indigo-100 rounded-lg transition-colors"
                    title={`Remove ${layersMap[id]?.name}`}
                    aria-label={`Remove ${layersMap[id]?.name}`}
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 italic font-medium pl-1">
              Standard personality.
            </p>
          )}
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4">
            <Globe size={14} className="text-slate-400" />
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Engine
            </h3>
          </div>
          {selectedProvider ? (
            <span className="inline-flex items-center px-4 py-2 bg-slate-900 text-white text-sm font-black rounded-xl shadow-lg shadow-slate-200">
              {selectedProvider}
            </span>
          ) : (
            <p className="text-sm text-slate-400 italic font-medium pl-1">
              Select an AI model...
            </p>
          )}
        </section>
      </div>

      <div className="p-8 border-t border-slate-100 bg-slate-50/50 space-y-5">
        <div className="space-y-3">
          <label className="text-sm font-black text-slate-700 flex items-center gap-2">
            Finalize Agent
            {!selectedProfileId && (
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-tight">
                (Profile required)
              </span>
            )}
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Give your agent a name..."
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="input-field flex-1 shadow-inner bg-white/50 focus:bg-white"
            />
            <button
              onClick={onSave}
              disabled={!agentName.trim() || !selectedProfileId}
              className="btn-base btn-primary-custom gap-2 disabled:grayscale disabled:opacity-50 transition-all group shrink-0"
              title={
                !selectedProfileId
                  ? "Select a profile first"
                  : !agentName.trim()
                    ? "Enter an agent name"
                    : "Save Agent to Laboratory"
              }
            >
              <Save
                size={18}
                className="group-hover:scale-110 transition-transform"
              />
              Save Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
