import { useState, useEffect, useCallback, useRef } from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { AgentData } from '../../types';
import { X, Plus, MoreVertical, Cpu, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { getIcon } from './DraggableCard';

interface Props {
  data: AgentData | null;
  selectedSkills: string[];
  selectedLayers: string[];
  removeSkill: (id: string) => void;
  removeLayer: (id: string) => void;
  isActive: boolean;
  editingConnectionId: string | null;
  setEditingConnectionId: (id: string | null) => void;
  onRefresh: () => void;
  isFocused: boolean;
}

const ConnectionLine = ({ isEditing, onEdit, disabled }: { isEditing: boolean, onEdit: () => void, disabled: boolean }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    margin: '4px 0', 
    zIndex: 1,
    opacity: disabled ? 0.3 : 1,
    pointerEvents: disabled ? 'none' : 'auto'
  }}>
    <div style={{ width: '1px', height: '12px', background: isEditing ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)', transition: 'all 0.3s' }}></div>
    <button 
      className={`connect-edit-btn ${isEditing ? 'active' : ''}`}
      onClick={onEdit}
      style={isEditing ? { borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)', background: 'rgba(0, 240, 255, 0.1)' } : {}}
    >
      {isEditing ? 'CONFIGURING...' : 'Connect/Edit ▼'}
    </button>
    <div style={{ width: '1px', height: '12px', background: isEditing ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)', transition: 'all 0.3s' }}></div>
  </div>
);

export function AgentCanvas({ 
  data, selectedSkills, selectedLayers, removeSkill, removeLayer, isActive, 
  editingConnectionId, setEditingConnectionId, onRefresh,
  isFocused
}: Props) {
  const { isOver, setNodeRef } = useDroppable({
    id: 'agent-canvas-dropzone',
  });

  const combinedNodes = [
    ...selectedSkills.map(id => ({ id, type: 'skill', data: data?.skills?.find(s => s.id === id) })),
    ...selectedLayers.map(id => ({ id, type: 'layer', data: data?.layers?.find(l => l.id === id) }))
  ].filter(n => n.data);

  // Keyboard Navigation State
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const prevIsFocused = useRef(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isActive || !isFocused) return;

    // 0 is Core Agent, 1 to N are combinedNodes
    const totalItems = combinedNodes.length + 1;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const direction = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : -1;
      setSelectedIndex(prev => (prev + direction + totalItems) % totalItems);
    } else if (e.key === 'Escape') {
      setSelectedIndex(-1);
    }
  }, [combinedNodes.length, isActive, isFocused]);

  // Sync selection with Sidebar and handle scrollIntoView
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (selectedIndex === -1) return;

    // Index 0: Core Agent (Global Settings)
    if (selectedIndex === 0) {
      setEditingConnectionId(null);
    } else {
      // Index 1+: Combined Nodes (Skill/Layer Connection Settings)
      const connectionId = `conn_${selectedIndex - 1}`;
      setEditingConnectionId(connectionId);
    }

    // Scroll into view
    const selectedCard = cardRefs.current[selectedIndex];
    if (selectedCard) {
      selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedIndex, setEditingConnectionId]);

  useEffect(() => {
    if (isFocused && !prevIsFocused.current) {
      setSelectedIndex(0);
    }
    prevIsFocused.current = isFocused;
  }, [isFocused]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      handleKeyDown(e);
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [handleKeyDown]);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      width: '100%', 
      height: '100%',
      filter: isActive ? 'none' : 'grayscale(1) brightness(0.6)',
      transition: 'filter 0.5s ease'
    }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div>
               <h2 style={{ margin: 0, fontSize: '18px', color: '#fff', fontWeight: 600, letterSpacing: '1px' }}>AGENT CANVAS</h2>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isActive ? 'var(--accent-cyan)' : '#8b949e', boxShadow: isActive ? '0 0 8px var(--accent-cyan)' : 'none' }}></div>
                  <span style={{ fontSize: '11px', color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {isActive ? 'System Live' : 'System Offline (Standby)'}
                  </span>
               </div>
            </div>
            <button 
              onClick={onRefresh}
              title="Refresh Canvas"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '6px',
                borderRadius: '8px',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-cyan)'; e.currentTarget.style.borderColor = 'var(--accent-cyan)'; }}
              onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            >
              <RefreshCw size={14} />
            </button>
         </div>
         {isActive ? <CheckCircle2 size={18} color="var(--accent-cyan)" /> : <AlertCircle size={18} color="var(--text-secondary)" />}
      </div>

      <div 
        ref={setNodeRef} 
        onMouseDown={() => setSelectedIndex(-1)}
        style={{ 
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingBottom: '40px',
          width: '100%',
          pointerEvents: isActive ? 'auto' : 'none'
        }}
      >
        <div 
          ref={el => { cardRefs.current[0] = el; }}
          onClick={() => setSelectedIndex(0)}
          className={`glass-card-base ${selectedIndex === 0 ? 'keyboard-focused' : ''}`} 
          style={{ 
            width: '100%', 
            maxWidth: '460px',
            borderRadius: '16px', 
            padding: '20px'
        }}>
           <div className="glass-bloom" style={{ background: 'radial-gradient(circle, var(--accent-cyan-glow) 0%, transparent 70%)', opacity: 0.3 }} />
           <div className="glass-edge-light" />
           <div className="glass-noise" />
           <div className="glass-content">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
               <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                   <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(0,240,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0,240,255,0.4)', boxShadow: isActive ? '0 0 20px rgba(0,240,255,0.3)' : 'none' }}>
                       <Cpu size={20} color="var(--accent-cyan)" />
                   </div>
                   <div>
                       <h3 style={{ margin: 0, fontSize: '14px', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>Core Agent <span style={{ color: 'var(--accent-cyan)', textShadow: '0 0 10px rgba(0,240,255,0.5)' }}>v1.0</span></h3>
                       <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px', lineHeight: 1.4 }}>
                         Main Operational Profile
                       </div>
                   </div>
               </div>
               <button style={{ background: 'transparent', border: 'none', padding: 0, color: 'rgba(255,255,255,0.4)', boxShadow: 'none' }}>
                 <MoreVertical size={16} />
               </button>
            </div>
         </div>
        </div>
        
        {combinedNodes.map((node, index) => {
          const accentColor = node.type === 'skill' ? 'var(--accent-cyan)' : 'var(--accent-purple)';
          const connectionId = `conn_${index}`;
          
          return (
            <div key={`${node.type}_${node.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '380px' }}>
              <ConnectionLine 
                disabled={!isActive}
                isEditing={editingConnectionId === connectionId} 
                onEdit={() => setEditingConnectionId(editingConnectionId === connectionId ? null : connectionId)} 
              />
              
              <div 
                ref={el => { cardRefs.current[index + 1] = el; }}
                onClick={() => setSelectedIndex(index + 1)}
                className={`glass-card-base ${selectedIndex === index + 1 ? 'keyboard-focused' : ''}`} 
                style={{ 
                width: '100%', 
                borderRadius: '16px', 
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderColor: editingConnectionId === connectionId ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.07)'
              }}>
                <div className="glass-bloom" style={{
                    background: `radial-gradient(circle, ${node.type === 'skill' ? 'rgba(34,211,238,0.22)' : 'rgba(168,85,247,0.22)'} 0%, rgba(0,0,0,0) 65%)`,
                    opacity: 0.4
                  }} />
                <div className="glass-edge-light" />
                <div className="glass-side-light" />
                <div className="glass-noise" />

                <div className="glass-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                       {getIcon(node.data!.name)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                       <span style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{node.data!.name}</span>
                       <span style={{ fontSize: '10px', color: accentColor, marginTop: '2px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>{node.type === 'skill' ? (node.data as any).category : (node.data as any).type || 'Layer'}</span>
                    </div>
                  </div>
                  
                  <button onClick={() => node.type === 'skill' ? removeSkill(node.id) : removeLayer(node.id)} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', boxShadow: 'none', padding: '4px', cursor: 'pointer' }}>
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '380px' }}>
          <ConnectionLine 
            disabled={!isActive}
            isEditing={editingConnectionId === 'conn_last'} 
            onEdit={() => setEditingConnectionId(editingConnectionId === 'conn_last' ? null : 'conn_last')} 
          />
          <div 
             className={`drop-zone ${isOver ? 'is-over' : ''}`}
             style={{ 
               width: '100%', 
               height: '100px',
               background: isOver ? 'rgba(0, 240, 255, 0.05)' : 'rgba(255,255,255,0.01)', 
               border: isOver ? '2px dashed var(--accent-cyan)' : '2px dashed rgba(255,255,255,0.1)', 
               borderRadius: '16px',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               gap: '8px'
             }}
          >
             <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: isOver ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Plus size={16} color={isOver ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.4)'} />
             </div>
             <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px', color: isOver ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.3)', fontWeight: 600 }}>Drop Elements</span>
            </div>
         </div>
        </div>
    </div>
  );
}
