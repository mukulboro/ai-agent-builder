import { motion } from 'framer-motion';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { useAgentBuilderContext } from '../../contexts/AgentBuilderContext';
import { FADE_IN_SCALE } from '../../constants/animations';
import { AgentAvatar } from './AgentAvatar';
import { TagList } from './TagList';
import { ProTip } from './ProTip';

export const AgentPreview = () => {
  const {
    data,
    selectedProfile: selectedProfileId,
    selectedSkills: selectedSkillIds,
    selectedLayers: selectedLayerIds,
    selectedProvider,
    agentName
  } = useAgentBuilderContext();
  if (!data) return null;

  const profile = data.agentProfiles.find(p => p.id === selectedProfileId);
  const skills = selectedSkillIds
    .map(id => data.skills.find(s => s.id === id))
    .filter(Boolean) as { id: string; name: string }[];
  const layers = selectedLayerIds
    .map(id => data.layers.find(l => l.id === id))
    .filter(Boolean) as { id: string; name: string }[];

  return (
    <div className="w-full lg:w-80 flex flex-col gap-6 sticky top-8">
      <h2 className="text-xl font-bold text-text-main px-2 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-primary fill-current" />
        Live Preview
      </h2>

      <motion.div
        layout
        {...FADE_IN_SCALE}
        className="relative bg-surface rounded-container p-6 shadow-popover shadow-primary-border border border-border-light overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-primary/10 to-violet-500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-700" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-linear-to-tr from-emerald-500/10 to-teal-500/10 rounded-tr-full -ml-6 -mb-6 transition-transform group-hover:scale-110 duration-700" />

        <div className="relative z-10 flex flex-col gap-6">
          <AgentAvatar agentName={agentName} profileName={profile?.name} />

          <div className="space-y-4">
            <TagList
              title="Capabilities"
              items={skills}
              emptyMessage="Awaiting skills..."
              colorTheme="emerald"
            />

            <TagList
              title="Cognition Layers"
              items={layers}
              emptyMessage="Awaiting personality..."
              colorTheme="blue"
            />

            <div className="pt-4 border-t border-border-light">
              <div className="flex items-center justify-between text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2">
                <span>AI Backbone</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-bg-subtle rounded-element border border-border-light">
                <BrainCircuit className="w-4 h-4 text-text-muted/40 font-bold" />
                <span className="text-xs font-bold text-text-main">
                  {selectedProvider || 'Auto-match'}
                </span>
              </div>
            </div>

            {profile && (
              <div className="p-3 bg-primary-light border border-primary-border rounded-element">
                <p className="text-[11px] text-text-muted font-medium leading-relaxed italic">
                  "{profile.description}"
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <ProTip />
    </div>
  );
};
