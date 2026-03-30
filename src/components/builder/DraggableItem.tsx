import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Move, Info } from 'lucide-react';
import type { Skill, Layer } from '../../types';

interface DraggableItemProps {
  item: Skill | Layer;
  type: 'skill' | 'layer';
}

export const DraggableItem: React.FC<DraggableItemProps> = ({ item, type }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `${type}-${item.id}`,
      data: {
        item,
        type
      }
    });

  const style = {
    transform: CSS.Translate.toString(transform)
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        relative group p-4 rounded-element border-2 transition-all cursor-grab active:cursor-grabbing
        ${isDragging ? 'opacity-50 z-50 scale-105 border-primary-muted bg-primary-light shadow-popover shadow-primary-border' : 'border-border-light bg-surface hover:border-primary-border hover:shadow-card'}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-bold text-text-main">{item.name}</h4>
        <Move className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
      </div>

      <p className="text-sm text-text-muted line-clamp-2 leading-relaxed mb-3">
        {item.description}
      </p>

      <div className="flex items-center justify-between">
        <span
          className={`
          text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full
          ${type === 'skill' ? 'bg-emerald-100 text-emerald-700' : 'bg-primary-light text-primary'}
        `}
        >
          {type === 'skill' ? (item as Skill).category : (item as Layer).type}
        </span>

        <div className="relative group/info">
          <Info className="w-4 h-4 text-text-muted/30 hover:text-text-muted cursor-help" />
          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-text-main text-white text-[10px] rounded shadow-popover opacity-0 group-hover/info:opacity-100 transition-opacity pointer-events-none z-100">
            {item.description}
          </div>
        </div>
      </div>
    </div>
  );
};
