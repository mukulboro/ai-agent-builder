import { GripVertical } from 'lucide-react';

interface DragOverlayContentProps {
  activeDragItem: {
    name: string;
    category: string;
    type: string;
  } | null;
}

export function DragOverlayContent({ activeDragItem }: DragOverlayContentProps) {
  if (!activeDragItem) return null;

  return (
    <div style={{ 
      padding: '16px', 
      display: 'flex', 
      flexDirection: 'column', 
      background: 'linear-gradient(160deg, rgba(30, 35, 50, 0.95) 0%, rgba(15, 18, 25, 0.95) 100%)', 
      border: `1px solid rgba(${activeDragItem.type === 'skill' ? '0, 240, 255' : '190, 88, 255'}, 0.9)`, 
      borderRadius: '16px', 
      boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 50px rgba(${activeDragItem.type === 'skill' ? '0, 240, 255' : '190, 88, 255'}, 0.5), inset 0 0 20px rgba(${activeDragItem.type === 'skill' ? '0, 240, 255' : '190, 88, 255'}, 0.2)`,
      width: '146px', 
      height: '140px',
      transform: 'scale(1.05) rotate(2deg)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{ 
           width: '32px', height: '32px', 
           borderRadius: '8px', 
           background: 'rgba(0, 240, 255, 0.1)', 
           display: 'flex', alignItems: 'center', justifyContent: 'center',
           border: '1px solid rgba(0, 240, 255, 0.3)'
        }}>
           <GripVertical size={16} color="var(--accent-cyan)" />
        </div>
      </div>
      
      <div style={{ fontWeight: 600, fontSize: '13px', color: '#fff', letterSpacing: '0.2px', marginBottom: '6px', lineHeight: 1.2 }}>{activeDragItem.name}</div>
      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>
        Configure the agent to handle {activeDragItem.name.toLowerCase()} capabilities seamlessly.
      </div>
    </div>
  );
}
