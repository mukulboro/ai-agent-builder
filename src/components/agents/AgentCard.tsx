import { motion } from 'framer-motion';
import { Bot, ExternalLink, Layers, Sparkles, Trash2, Zap } from 'lucide-react';
import { FADE_IN_UP } from '../../constants/animations';
import type { SavedAgent, AgentProfile } from '../../types';

interface AgentCardProps {
  agent: SavedAgent;
  index: number;
  profile?: AgentProfile;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (index: number) => void;
}

export const AgentCard = ({
  agent,
  index,
  profile,
  onLoad,
  onDelete
}: AgentCardProps) => {
  return (
    <motion.div
      layout
      {...FADE_IN_UP}
      className="group relative bg-surface rounded-card p-5 shadow-card border border-border-light hover:shadow-popover hover:border-primary-border transition-all duration-300"
    >
      <div className="absolute top-3 right-3 flex gap-2">
        <button
          onClick={() => onDelete(index)}
          className="p-1.5 bg-danger-light text-danger rounded-lg hover:bg-danger-hover transition-colors shadow-sm ring-1 ring-danger-hover"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-start gap-3 mb-4">
        <div className="w-12 h-12 bg-linear-to-br from-primary-light to-violet-50 rounded-lg flex items-center justify-center border border-primary-border group-hover:bg-primary group-hover:border-primary transition-all duration-500">
          <Bot className="w-6 h-6 text-primary group-hover:text-secondary transition-colors duration-500" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-black text-text-main group-hover:text-primary transition-colors truncate">
            {agent.name}
          </h3>
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-primary-muted group-hover:animate-pulse" />
            {profile?.name || 'Standard Profile'}
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-5">
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 bg-bg-subtle/50 rounded-lg border border-border-light group-hover:bg-surface transition-colors duration-500 text-text-main">
            <div className="flex items-center gap-1.5 text-text-muted mb-0.5">
              <Zap className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-extrabold uppercase tracking-widest">
                Skills
              </span>
            </div>
            <span className="text-base font-black tracking-tight leading-none">
              {agent.skillIds?.length || 0}
            </span>
          </div>
          <div className="p-2.5 bg-bg-subtle/50 rounded-lg border border-border-light group-hover:bg-surface transition-colors duration-500 text-text-main">
            <div className="flex items-center gap-1.5 text-text-muted mb-0.5">
              <Layers className="w-3 h-3 text-primary" />
              <span className="text-[9px] font-extrabold uppercase tracking-widest">
                Layers
              </span>
            </div>
            <span className="text-base font-black tracking-tight leading-none">
              {agent.layerIds?.length || 0}
            </span>
          </div>
        </div>

        <div className="px-3 py-1.5 bg-bg-subtle/50 rounded-lg border border-dashed border-border-main">
          <span className="text-[9px] font-extrabold text-text-muted uppercase tracking-widest block mb-0.5">
            Backbone
          </span>
          <span className="text-[11px] font-bold text-text-muted block truncate">
            {agent.provider || 'Unspecified'}
          </span>
        </div>
      </div>

      <button
        onClick={() => onLoad(agent)}
        className="btn-secondary w-full py-2.5 flex items-center justify-center gap-2 text-xs font-black"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        Recall Config
      </button>

      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/2 rounded-container pointer-events-none transition-colors duration-500" />
    </motion.div>
  );
};
