import { useEffect, useCallback, useRef } from 'react';
import type { AgentData } from '../../types';
import { DraggableCard } from '../builder/DraggableCard';

interface Props {
  data: AgentData | null;
  loading: boolean;
  isFocused: boolean;
  selectedIndex: number;
  setSelectedIndex: (index: number | ((prev: number) => number)) => void;
  onAddSkill: (id: string) => void;
  onAddLayer: (id: string) => void;
}

export function LeftSidebar({ 
  data, loading, isFocused, selectedIndex, setSelectedIndex, 
  onAddSkill, onAddLayer 
}: Props) {
  
  const skills = data?.skills || [];
  const layers = data?.layers || [];
  const totalItems = skills.length + layers.length;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isFocused) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => {
        if (prev === -1) return 0;
        return (prev + 2) < totalItems ? prev + 2 : prev;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => {
        if (prev === -1) return 0;
        return (prev - 2 >= 0) ? prev - 2 : prev;
      });
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIndex(prev => {
        if (prev === -1) return 0;
        // If in left col (even) and has item to right
        if (prev % 2 === 0 && (prev + 1) < totalItems) return prev + 1;
        return prev;
      });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIndex(prev => {
        if (prev === -1) return 0;
        // If in right col (odd)
        if (prev % 2 !== 0) return prev - 1;
        return prev;
      });
    } else if (e.key === 'Enter' && selectedIndex !== -1) {
      e.preventDefault();
      if (selectedIndex < skills.length) {
        onAddSkill(skills[selectedIndex].id);
      } else {
        onAddLayer(layers[selectedIndex - skills.length].id);
      }
    }
  }, [isFocused, totalItems, selectedIndex, skills, layers, onAddSkill, onAddLayer, setSelectedIndex]);

  useEffect(() => {
    if (isFocused && selectedIndex !== -1 && cardRefs.current[selectedIndex]) {
      cardRefs.current[selectedIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [selectedIndex, isFocused]);

  useEffect(() => {
    if (isFocused && selectedIndex === -1) {
      setSelectedIndex(0);
    }
  }, [isFocused, selectedIndex, setSelectedIndex]);

  useEffect(() => {
    if (isFocused) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, handleKeyDown]);

  return (
    <div className={`liquid-glass-panel ${isFocused ? 'focus-ring' : ''}`} style={{ 
      width: '340px', 
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-secondary)', margin: 0, fontWeight: 700 }}>Build Elements</h3>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }} className="custom-scroll">
        
        {loading && <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Loading elements...</div>}

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ 
            fontSize: '10px', 
            textTransform: 'uppercase', 
            letterSpacing: '3px', 
            color: 'var(--accent-cyan)', 
            marginBottom: '16px', 
            fontWeight: 800,
            fontFamily: 'Outfit, sans-serif',
            textShadow: '0 0 12px rgba(0, 240, 255, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 8px var(--accent-cyan)' }} />
            Skills
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {skills.map((s, idx) => (
              <div key={s.id} ref={el => { cardRefs.current[idx] = el; }}>
                <DraggableCard 
                  id={`skill_${s.id}`} 
                  name={s.name} 
                  categoryOrType={s.category} 
                  isFocused={isFocused && selectedIndex === idx}
                  onSelect={() => setSelectedIndex(idx)}
                />
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <h4 style={{ 
            fontSize: '10px', 
            textTransform: 'uppercase', 
            letterSpacing: '3px', 
            color: 'var(--accent-purple)', 
            marginBottom: '16px', 
            fontWeight: 800,
            fontFamily: 'Outfit, sans-serif',
            textShadow: '0 0 12px rgba(168, 85, 247, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-purple)', boxShadow: '0 0 8px var(--accent-purple)' }} />
            Personality Layers
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {layers.map((l, idx) => {
              const globalIdx = skills.length + idx;
              return (
                <div key={l.id} ref={el => { cardRefs.current[globalIdx] = el; }}>
                  <DraggableCard 
                    id={`layer_${l.id}`} 
                    name={l.name} 
                    categoryOrType={l.type} 
                    isFocused={isFocused && selectedIndex === globalIdx}
                    onSelect={() => setSelectedIndex(globalIdx)}
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
