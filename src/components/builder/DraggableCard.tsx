import { useDraggable } from '@dnd-kit/core';
import { 
  Headset, BarChart2, PenTool, Search, Heart, Briefcase, Smile, 
  AlignLeft, GripVertical, Code, MessageSquare, Zap 
} from 'lucide-react';

interface Props {
  id: string; 
  name: string;
  categoryOrType: string;
  isFocused?: boolean;
  onSelect?: () => void;
}

export const getIcon = (name: string) => {
  const n = name.toLowerCase();
  
  if (n.includes('support')) return <Headset size={16} color="var(--accent-cyan)" />;
  if (n.includes('analysis')) return <BarChart2 size={16} color="var(--accent-purple)" />;
  if (n.includes('research') || n.includes('market')) return <Search size={16} color="var(--accent-purple)" />;
  if (n.includes('generation') || n.includes('writing')) return <PenTool size={16} color="var(--accent-cyan)" />;
  if (n.includes('code')) return <Code size={16} color="var(--accent-purple)" />;
  if (n.includes('sentiment') || n.includes('humorous') || n.includes('smile')) return <Smile size={16} color="var(--accent-cyan)" />;
  if (n.includes('empathetic') || n.includes('heart')) return <Heart size={16} color="var(--accent-cyan)" />;
  if (n.includes('professional') || n.includes('briefcase')) return <Briefcase size={16} color="var(--accent-purple)" />;
  if (n.includes('concise')) return <AlignLeft size={16} color="var(--accent-cyan)" />;
  if (n.includes('zap')) return <Zap size={16} color="var(--accent-cyan)" />;
  
  return <MessageSquare size={16} color="var(--text-secondary)" />;
}

export function DraggableCard({ id, name, categoryOrType, isFocused, onSelect }: Props) {

  const isSkill = id.startsWith('skill_') || categoryOrType.toLowerCase().includes('skill');

  const glowColor = isSkill
    ? 'rgba(34,211,238,0.22)'   // cyan
    : 'rgba(168,85,247,0.22)';  // purple

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: id,
    data: { name, categoryOrType, type: isSkill ? 'skill' : 'layer', originalId: id.replace(/^(skill_|layer_)/, '') }
  });

  return (
    <div 
      ref={setNodeRef} 
      {...listeners} 
      {...attributes}
      onClick={onSelect}
      className={`glass-card-base draggable-card ${isDragging ? 'dragging-original' : ''} ${isFocused ? 'keyboard-focused' : ''}`}
      style={{ 
        padding: '16px', 
        display: 'flex', 
        flexDirection: 'column', 
        borderRadius: '16px', 
        userSelect: 'none',
        height: '140px',
        cursor: 'grab',
        transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)'
      }}
    >
      {/* Dynamic Bloom color based on type */}
      <div
        className="glass-bloom"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0) 65%)`
        }}
      />

      <div className="glass-edge-light" />
      <div className="glass-side-light" />
      <div className="glass-noise" />

      {/* subtle idle glass tint */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '16px',
        background: `radial-gradient(circle at 35% 25%, ${glowColor} 0%, rgba(0,0,0,0) 70%)`,
        opacity: 0.15,
        pointerEvents: 'none'
      }} />

      <div className="glass-content" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          
          <div style={{ 
             width: '32px', height: '32px', 
             borderRadius: '8px', 
             background: 'rgba(255,255,255,0.07)',
             display: 'flex', alignItems: 'center', justifyContent: 'center',
             border: '1px solid rgba(255,255,255,0.12)'
          }}>
             {getIcon(name)}
          </div>

          <div style={{ opacity: 0.25, marginTop: '-4px', marginRight: '-6px' }}>
            <GripVertical size={14} color="#fff" />
          </div>
        </div>
        
        <div style={{ fontWeight: 600, fontSize: '13px', color: '#fff', letterSpacing: '0.2px', marginBottom: '6px', lineHeight: 1.2 }}>
          {name}
        </div>

        <div style={{ 
          fontSize: '10px', 
          color: 'rgba(255,255,255,0.6)', 
          lineHeight: 1.4, 
          overflow: 'hidden', 
          display: '-webkit-box', 
          WebkitLineClamp: 3, 
          WebkitBoxOrient: 'vertical' 
        }}>
          Configure the agent to handle {name.toLowerCase()} capabilities seamlessly.
        </div>

      </div>
    </div>
  );
}
