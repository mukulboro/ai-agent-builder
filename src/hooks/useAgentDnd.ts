import { useState } from 'react';
import { 
  useSensor, 
  useSensors, 
  PointerSensor, 
  type DragStartEvent, 
  type DragEndEvent 
} from '@dnd-kit/core';
import type { Skill, Layer } from '../types';

interface UseAgentDndProps {
  onSkillAdd: (id: string) => void;
  onLayerAdd: (id: string) => void;
}

export const useAgentDnd = ({ onSkillAdd, onLayerAdd }: UseAgentDndProps) => {
  const [activeItem, setActiveItem] = useState<{ item: Skill | Layer; type: 'skill' | 'layer' } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveItem(active.data.current as { item: Skill | Layer; type: 'skill' | 'layer' });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;
    setActiveItem(null);

    if (over && over.id === 'canvas-dropzone') {
      const { item, type } = active.data.current as { item: Skill | Layer; type: 'skill' | 'layer' };
      if (type === 'skill') {
        onSkillAdd(item.id);
      } else {
        onLayerAdd(item.id);
      }
    }
  };

  return {
    activeItem,
    sensors,
    handleDragStart,
    handleDragEnd,
  };
};
