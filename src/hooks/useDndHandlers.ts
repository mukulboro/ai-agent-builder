import { useState, useCallback } from 'react';
import { useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import type { DragStartEvent, DragEndEvent } from '@dnd-kit/core';

interface DndHandlersProps {
  onAddSkill: (id: string) => void;
  onAddLayer: (id: string) => void;
}

export function useDndHandlers({ onAddSkill, onAddLayer }: DndHandlersProps) {
  const [activeDragItem, setActiveDragItem] = useState<{name: string, category: string, type: string} | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const dragItemData = (active.data.current as any) || {};
    setActiveDragItem({ 
      name: dragItemData.name || 'Module', 
      category: dragItemData.categoryOrType || 'COMPONENT', 
      type: String(active.id).startsWith('skill_') ? 'skill' : 'layer' 
    });
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveDragItem(null);
    const { over, active } = event;
    
    if (over && over.id === 'agent-canvas-dropzone') {
      const activeId = String(active.id);
      
      if (activeId.startsWith('skill_')) {
        const id = activeId.replace('skill_', '');
        onAddSkill(id);
      } else if (activeId.startsWith('layer_')) {
        const id = activeId.replace('layer_', '');
        onAddLayer(id);
      }
    }
  }, [onAddSkill, onAddLayer]);

  return { sensors, activeDragItem, handleDragStart, handleDragEnd };
}
