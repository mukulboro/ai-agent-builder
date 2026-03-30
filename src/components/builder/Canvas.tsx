import { useDroppable } from '@dnd-kit/core';
import { Layers, Zap } from 'lucide-react';
import { useAgentBuilderContext } from '../../contexts/AgentBuilderContext';

import { CanvasFooter } from './canvas/CanvasFooter';
import { ChipList } from './canvas/ChipList';
import { DropOverlay } from './canvas/DropOverlay';
import { ProfileSelector } from './canvas/ProfileSelector';

export const Canvas = () => {
  const {
    data,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    agentName,
    selectedProvider,
    setAgentName,
    setSelectedProvider,
    handleProfileSelect,
    handleSkillRemove,
    handleLayerRemove,
    handleSaveAgent
  } = useAgentBuilderContext();

  const { isOver, setNodeRef } = useDroppable({
    id: 'canvas-dropzone'
  });

  if (!data) return null;

  const activeSkills = selectedSkills
    .map(id => data.skills.find(s => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const activeLayers = selectedLayers
    .map(id => data.layers.find(l => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <div className="flex-1 flex flex-col gap-4 sm:gap-8 p-4 sm:p-8 bg-bg-subtle/50 rounded-container border-2 border-dashed border-border-main min-h-[500px] sm:min-h-[600px] transition-colors duration-300 relative overflow-hidden">
      <DropOverlay isOver={isOver} />

      <ProfileSelector
        profiles={data.agentProfiles}
        selectedProfile={selectedProfile}
        selectedProvider={selectedProvider}
        onProfileSelect={handleProfileSelect}
        onProviderSelect={setSelectedProvider}
      />

      <div ref={setNodeRef} className="flex-1 space-y-8 min-h-[200px]">
        <ChipList
          title="Active Skills"
          icon={<Zap className="w-4 h-4 text-emerald-500" />}
          items={activeSkills}
          emptyLabel="Drop skills here"
          colorClass="text-emerald-700"
          bgClass="bg-emerald-500"
          shadowClass="shadow-emerald-200"
          onRemove={handleSkillRemove}
        />

        <ChipList
          title="Personality Layers"
          icon={<Layers className="w-4 h-4 text-blue-500" />}
          items={activeLayers}
          emptyLabel="Drop layers here"
          colorClass="text-primary"
          bgClass="bg-primary"
          shadowClass="shadow-primary-border"
          onRemove={handleLayerRemove}
        />
      </div>

      <CanvasFooter
        agentName={agentName}
        onNameChange={setAgentName}
        onSave={handleSaveAgent}
      />
    </div>
  );
};
