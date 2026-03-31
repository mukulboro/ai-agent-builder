import { useDroppable } from '@dnd-kit/core';

interface DroppableZoneProps {
  id: string;
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export function DroppableZone({ id, title, children, icon }: DroppableZoneProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
        isOver
          ? 'bg-blue-50/80 border-blue-400 shadow-inner'
          : 'bg-white border-dashed border-gray-200 hover:border-blue-200'
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        {icon && <div className="text-blue-500">{icon}</div>}
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      </div>
      
      <div className="min-h-[100px] flex flex-col gap-3">
        {children}
      </div>

      {isOver && (
        <div className="absolute inset-0 bg-blue-500/10 rounded-2xl flex items-center justify-center backdrop-blur-[1px]">
          <span className="bg-blue-600 text-white font-bold px-4 py-2 rounded-full shadow-lg animate-bounce">
            Drop to Add
          </span>
        </div>
      )}
    </div>
  );
}
