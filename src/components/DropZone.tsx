import { useDroppable, useDndContext } from '@dnd-kit/core';
import type { ReactNode } from 'react';
import type { DragItem } from '../types';
import './DropZone.css';

interface DropZoneProps {
  id: string;
  label: string;
  icon: string;
  accepts: string;
  children: ReactNode;
  isEmpty: boolean;
  emptyText?: string;
}

/**
 * DropZone Component
 * 
 * Represents an individual category container (e.g., Profile, Skills, Layers)
 * on the Agent Canvas. It integrates `@dnd-kit/core`'s `useDroppable` to track
 * whether an active item is hovering over it, and rejects items that do not fit
 * its `accepts` criteria visually.
 * 
 * @param {DropZoneProps} props - Layout and dnd configuration properties 
 * @returns {JSX.Element} React Component
 */
export default function DropZone({ id, label, icon, accepts, children, isEmpty, emptyText }: DropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id });
  const { active } = useDndContext();

  const draggedItem = active?.data.current as DragItem | undefined;
  const isInvalid = isOver && draggedItem && draggedItem.type !== accepts;

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone${isOver && !isInvalid ? ' is-over' : ''}${isInvalid ? ' is-invalid' : ''}`}
      id={`dropzone-${id}`}
    >
      <div className="drop-zone-label">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      {isInvalid ? (
        <div className="drop-zone-empty" style={{ color: 'var(--accent-pink)' }}>
          🚫 Cannot drop {draggedItem.type} here
        </div>
      ) : isEmpty ? (
        <div className="drop-zone-empty">
          {isOver ? '✦ Release to add' : emptyText || 'Drag items here'}
        </div>
      ) : (
        <div className="drop-zone-items">
          {children}
        </div>
      )}
    </div>
  );
}
