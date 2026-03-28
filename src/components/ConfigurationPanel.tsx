import type { AgentData } from "@/types";
import { Brain, ChevronDown, Cpu, Globe, Sparkles } from "lucide-react";
import React from "react";

interface ConfigurationPanelProps {
  data: AgentData;
  selectedProfile: string;
  setSelectedProfile: (id: string) => void;
  onSkillSelect: (skillId: string) => void;
  onLayerSelect: (layerId: string) => void;
  selectedProvider: string;
  setSelectedProvider: (provider: string) => void;
}

const PROVIDERS = ["Gemini", "ChatGPT", "Kimi", "Claude", "DeepSeek"];

export const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({
  data,
  selectedProfile,
  setSelectedProfile,
  onSkillSelect,
  onLayerSelect,
  selectedProvider,
  setSelectedProvider,
}) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
          <Brain size={16} className="text-blue-500" />
          Base Profile
        </label>
        <div className="relative group" title="Select a base identity for your AI">
          <select
            value={selectedProfile}
            onChange={(e) => setSelectedProfile(e.target.value)}
            className="select-field pr-10 group-hover:border-blue-400 transition-colors"
            aria-label="Select Base Profile"
          >
            <option value="">Select a Profile</option>
            {data.agentProfiles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors"
            size={18}
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
          <Sparkles size={16} className="text-amber-500" />
          Add Skill
        </label>
        <div className="relative group" title="Add a specialized capability to your AI">
          <select
            value=""
            onChange={(e) => onSkillSelect(e.target.value)}
            className="select-field pr-10 group-hover:border-blue-400 transition-colors"
            aria-label="Add Skill"
          >
            <option value="" disabled>
              Select a Skill to Add
            </option>
            {data.skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.category})
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors"
            size={18}
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
          <Cpu size={16} className="text-indigo-500" />
          Personality Layer
        </label>
        <div className="relative group" title="Add a unique behavioral layer">
          <select
            value=""
            onChange={(e) => onLayerSelect(e.target.value)}
            className="select-field pr-10 group-hover:border-blue-400 transition-colors"
            aria-label="Add Personality Layer"
          >
            <option value="" disabled>
              Select a Layer to Add
            </option>
            {data.layers.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name} ({l.type})
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors"
            size={18}
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
          <Globe size={16} className="text-emerald-500" />
          AI Provider
        </label>
        <div className="relative group" title="Choose the underlying AI engine">
          <select
            value={selectedProvider}
            onChange={(e) => setSelectedProvider(e.target.value)}
            className="select-field pr-10 group-hover:border-blue-400 transition-colors"
            aria-label="Select AI Provider"
          >
            <option value="">Select an AI Provider</option>
            {PROVIDERS.map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors"
            size={18}
          />
        </div>
      </div>
    </div>
  );
};
