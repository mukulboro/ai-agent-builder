import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Sparkles, Zap, Search, Brain } from 'lucide-react';

interface DraggableItemProps {
  id: string;
  name: string;
  type: 'skill' | 'layer';
  description?: string;
  category?: string;
  disabled?: boolean;
}

const getIcon = (type: string, category?: string) => {
  if (type === 'layer') return <Brain className="text-purple-500" size={24} />;
  
  switch(category) {
    case 'information': return <Search className="text-blue-500" size={24} />;
    case 'action': return <Zap className="text-yellow-500" size={24} />;
    default: return <Sparkles className="text-emerald-500" size={24} />;
  }
};

export function DraggableItem({ id, name, type, description, category, disabled }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { type, name, description },
    disabled
  });

  const style = transform ? {
    transform: CSS.Translate.toString(transform),
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`relative p-4 rounded-xl border flex items-start gap-4 transition-all duration-200 ${
        disabled 
          ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200' 
          : 'cursor-grab bg-white border-gray-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50/50 hover:-translate-y-0.5 z-10'
      } ${isDragging ? 'opacity-30 scale-95 shadow-none' : ''}`}
    >
      <div className={`mt-1 ${disabled ? 'text-gray-300' : 'text-gray-400'}`}>
        <GripVertical size={20} />
      </div>
      
      <div className="flex-shrink-0 mt-0.5">
        {getIcon(type, category)}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className={`font-bold ${disabled ? 'text-gray-500' : 'text-gray-800'} truncate`}>
          {name}
        </h4>
        {description && (
          <p className={`text-xs mt-1 leading-relaxed line-clamp-2 ${disabled ? 'text-gray-400' : 'text-gray-500'}`}>
            {description}
          </p>
        )}
      </div>

      {disabled && (
        <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">
          Added
        </span>
      )}
    </div>
  );
}
