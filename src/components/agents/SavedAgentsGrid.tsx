import { AnimatePresence, motion } from 'framer-motion';
import { Database, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { STAGGER_CONTAINER } from '../../constants/animations';
import { useAgentBuilderContext } from '../../contexts/AgentBuilderContext';
import { ConfirmationModal } from '../ui/ConfirmationModal';
import { AgentCard } from './AgentCard';

export const SavedAgentsGrid = () => {
  const {
    savedAgents: agents,
    data,
    handleLoadAgent,
    handleDeleteAgent,
    handleClearAll
  } = useAgentBuilderContext();

  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  const triggerClearAll = () => {
    setConfirmConfig({
      isOpen: true,
      title: 'Clear All Agents?',
      message: 'Are you sure you want to delete your entire collection of agents? This cannot be undone.',
      onConfirm: handleClearAll
    });
  };

  const triggerDeleteAgent = (index: number) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Delete Agent?',
      message: `Are you sure you want to delete "${agents[index].name}"? This will remove all skills and layers associated with it.`,
      onConfirm: () => handleDeleteAgent(index)
    });
  };

  if (agents.length === 0) return null;

  return (
    <section id="saved-agents-section" className="mt-16 space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-4">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-black text-text-main flex items-center justify-center sm:justify-start gap-3 tracking-tight">
            <Database className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            Saved Agents
          </h2>
          <p className="text-text-muted font-medium italic text-sm sm:text-base">
            Your collection of high-performance AI personalities
          </p>
        </div>
        <button
          onClick={triggerClearAll}
          className="btn-action w-full sm:w-auto px-4 py-2 flex items-center justify-center gap-2 bg-danger-light! text-danger! font-bold rounded-element shadow-sm transition-all active:scale-95"
        >
          <Trash2 className="w-4 h-4" />
          <span className="text-sm">Delete All</span>
        </button>
      </div>

      <motion.div
        {...STAGGER_CONTAINER}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {agents.map((agent, index) => {
            const profile = data?.agentProfiles.find(
              p => p.id === agent.profileId
            );
            return (
              <AgentCard
                key={`${agent.name}-${index}`}
                agent={agent}
                index={index}
                profile={profile}
                onLoad={handleLoadAgent}
                onDelete={() => triggerDeleteAgent(index)}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      <ConfirmationModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        onConfirm={confirmConfig.onConfirm}
        onClose={() => setConfirmConfig(prev => ({ ...prev, isOpen: false }))}
      />
    </section>
  );
};
