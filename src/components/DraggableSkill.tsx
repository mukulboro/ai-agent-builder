import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, X, Cpu, Database, Mail, Calendar, FileText, Image, Code, Search, Globe, GitBranch, Share2 } from 'lucide-react';

interface DraggableSkillProps {
  id: string;
  name: string;
  category?: string;
  onRemove: (id: string) => void;
}

// Icon mapping for professional look
const getSkillIcon = (name: string) => {
  const iconProps = { size: 18, strokeWidth: 1.5 };
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('web') || lowerName.includes('search')) return <Search {...iconProps} />;
  if (lowerName.includes('code') || lowerName.includes('execution')) return <Code {...iconProps} />;
  if (lowerName.includes('database') || lowerName.includes('query')) return <Database {...iconProps} />;
  if (lowerName.includes('email')) return <Mail {...iconProps} />;
  if (lowerName.includes('calendar')) return <Calendar {...iconProps} />;
  if (lowerName.includes('pdf')) return <FileText {...iconProps} />;
  if (lowerName.includes('image')) return <Image {...iconProps} />;
  if (lowerName.includes('scraping')) return <Globe {...iconProps} />;
  if (lowerName.includes('git')) return <GitBranch {...iconProps} />;
  if (lowerName.includes('social')) return <Share2 {...iconProps} />;
  return <Cpu {...iconProps} />;
};

export const DraggableSkill: React.FC<DraggableSkillProps> = ({ 
  id, 
  name, 
  category, 
  onRemove 
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onRemove(id);
  };

  const categoryColor = category === 'action' ? '#ef4444' : '#3b82f6';
  const categoryLabel = category === 'action' ? 'Action' : 'Data';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="selected-skill-item"
    >
      <div className="skill-drag-area" {...attributes} {...listeners}>
        <GripVertical size={16} className="drag-icon" />
      </div>
      
      <div className="skill-icon-wrapper">
        {getSkillIcon(name)}
      </div>
      
      <div className="skill-details">
        <span className="skill-name">{name}</span>
        <span className="skill-category-badge" style={{ background: categoryColor }}>
          {categoryLabel}
        </span>
      </div>
      
      <button
        className="skill-remove-btn"
        onClick={handleRemove}
        onMouseDown={(e) => e.stopPropagation()}
        aria-label={`Remove ${name}`}
      >
        <X size={16} />
      </button>
    </div>
  );
};