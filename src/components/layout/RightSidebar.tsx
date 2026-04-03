import { useEffect, useRef } from 'react';
import type { AgentData } from '../../types';
import { Select } from '../ui/Select';
import { Rocket, ArrowLeft, Zap, Clock, ShieldCheck } from 'lucide-react';

interface Props {
  data: AgentData | null;
  selectedProfile: string;
  setSelectedProfile: (id: string) => void;
  selectedProvider: string;
  setSelectedProvider: (provider: string) => void;
  agentName: string;
  setAgentName: (name: string) => void;
  description: string;
  setDescription: (val: string) => void;
  tone: string;
  setTone: (val: string) => void;
  isActive: boolean;
  setIsActive: (val: boolean) => void;
  editingConnectionId: string | null;
  onBackToGlobal: () => void;
  onSave: () => void;
  isFocused: boolean;
  selectedIndex: number;
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>;
}

export function RightSidebar({ 
  selectedProvider, setSelectedProvider, 
  agentName, setAgentName, description, setDescription,
  tone, setTone, isActive, setIsActive, 
  editingConnectionId, onBackToGlobal, onSave,
  isFocused, selectedIndex, setSelectedIndex
}: Props) {

  const modelOptions = ['Nexus-Gamma', 'GPT-4o Liquid', 'Claude 3.5 Spat', 'DeepSeek-V3'].map(m => ({ label: m, value: m }));
  const toneOptions = ['High-Fidelity: Tone', 'Concise & Technical', 'Creative & Playful', 'Strictly Professional'].map(t => ({ label: t, value: t }));
  const inputRefs = useRef<(HTMLInputElement | HTMLTextAreaElement | HTMLDivElement | HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (!isFocused) return;

      const totalItems = 6; // Name, Model, Desc, Tone, Active, Deploy
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % totalItems);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + totalItems) % totalItems);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isFocused, setSelectedIndex]);

  useEffect(() => {
    if (isFocused && selectedIndex !== -1 && inputRefs.current[selectedIndex]) {
      const el = inputRefs.current[selectedIndex];
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      // If it's an actual input, focus it for real
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        el.focus();
      }
    }
  }, [selectedIndex, isFocused]);

  if (editingConnectionId) {
    return (
      <div className={`liquid-glass-panel ${isFocused ? 'focus-ring' : ''}`} style={{ width: '320px', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={onBackToGlobal} style={{ background: 'transparent', border: 'none', padding: '4px', cursor: 'pointer', color: 'var(--accent-cyan)' }}>
            <ArrowLeft size={16} />
          </button>
          <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#fff', margin: 0, fontWeight: 700, opacity: 0.9 }}>
            CONNECTION SETTINGS
          </h3>
        </div>

        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, overflowY: 'auto' }} className="custom-scroll">
          <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0, 240, 255, 0.03)', border: '1px solid rgba(0, 240, 255, 0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', marginBottom: '8px' }}>
              <Zap size={14} />
              <span style={{ fontSize: '12px', fontWeight: 600 }}>Edge ID: {editingConnectionId}</span>
            </div>
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>Configure the logic flow between these two operational modules.</p>
          </div>

          <div>
            <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Execution Latency</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '13px' }}>
               <Clock size={14} color="var(--accent-cyan)" />
               <input type="text" defaultValue="240ms" style={{ flex: 1 }} />
            </div>
          </div>

          <div>
            <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Security Protocol</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '13px' }}>
               <ShieldCheck size={14} color="var(--accent-cyan)" />
               <Select value="Layer 2 Encryption" onChange={() => {}} options={[{label: 'Layer 2 Encryption', value: 'l2'}]} />
            </div>
          </div>

          <div>
            <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Metadata Filter</label>
            <textarea rows={4} placeholder="e.g. filter(event => event.type === 'human')" />
          </div>
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.1)' }}>
          <button onClick={onBackToGlobal} style={{ 
            width: '100%', 
            padding: '12px', 
            borderRadius: '10px', 
            fontSize: '13px',
            background: 'var(--accent-cyan)',
            color: '#000',
            fontWeight: 700,
            boxShadow: '0 4px 15px rgba(0, 240, 255, 0.2)'
          }}>
            APPLY CONFIGURATION
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`liquid-glass-panel ${isFocused ? 'focus-ring' : ''}`} style={{ 
      width: '320px', 
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10
    }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#fff', margin: 0, fontWeight: 700, opacity: 0.9 }}>
          AGENT SETTINGS
        </h3>
      </div>

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, overflowY: 'auto' }} className="custom-scroll">
        
        {/* Agent Name */}
        <div style={{ borderRadius: '8px', padding: '4px' }} className={isFocused && selectedIndex === 0 ? 'keyboard-focused' : ''}>
          <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Agent Name</label>
          <input 
            ref={el => { inputRefs.current[0] = el; }}
            type="text" 
            placeholder="Customer Support Bot" 
            value={agentName}
            onChange={e => setAgentName(e.target.value)}
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          />
        </div>

        {/* Model */}
        <div style={{ borderRadius: '8px', padding: '4px' }} className={isFocused && selectedIndex === 1 ? 'keyboard-focused' : ''}>
          <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Model</label>
          <div ref={el => { inputRefs.current[1] = el as any; }}>
            <Select 
              value={selectedProvider} 
              onChange={setSelectedProvider}
              placeholder="Select a core model"
              options={modelOptions}
            />
          </div>
        </div>

        {/* Description */}
        <div style={{ borderRadius: '8px', padding: '4px' }} className={isFocused && selectedIndex === 2 ? 'keyboard-focused' : ''}>
          <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Description</label>
          <textarea 
            ref={el => { inputRefs.current[2] = el; }}
            rows={3}
            placeholder="This AI Agent is designed to handle..." 
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ resize: 'none', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
          />
        </div>

        {/* Tone */}
        <div style={{ borderRadius: '8px', padding: '4px' }} className={isFocused && selectedIndex === 3 ? 'keyboard-focused' : ''}>
          <label className="preview-label" style={{ display: 'block', marginBottom: '8px' }}>Tone</label>
          <div ref={el => { inputRefs.current[3] = el as any; }}>
            <Select 
              value={tone} 
              onChange={setTone}
              placeholder="Select interaction tone"
              options={toneOptions}
            />
          </div>
        </div>

        {/* Active Toggle */}
        <div 
          ref={el => { inputRefs.current[4] = el as any; }}
          className={isFocused && selectedIndex === 4 ? 'keyboard-focused' : ''} 
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderRadius: '8px' }}
        >
          <label className="preview-label" style={{ margin: 0 }}>Active</label>
          <label className="glass-toggle">
            <input 
              type="checkbox" 
              checked={isActive}
              onChange={e => setIsActive(e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '10px 0' }}></div>

        {/* Agent Output Preview */}
        <div>
          <label className="preview-label" style={{ display: 'block', marginBottom: '16px' }}>Agent Output Preview</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="preview-bubble assistant">
              {isActive ? 'Hello, Karuna, I am customer support and experience...' : 'SYSTEM OFFLINE: Please enable Active state to resume preview.'}
            </div>
            {isActive && (
              <>
                <div className="preview-bubble assistant" style={{ background: 'rgba(0, 240, 255, 0.05)', borderColor: 'rgba(0, 240, 255, 0.1)' }}>
                  Thank you! I am your code assistant for building...
                </div>
                <div className="preview-bubble assistant">
                  Hello, Karuna. Here is my response to...
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.1)' }}>
        <button 
          ref={el => { inputRefs.current[5] = el; }}
          onClick={onSave} 
          disabled={!isActive} 
          className={isFocused && selectedIndex === 5 ? 'keyboard-focused' : ''}
          style={{ 
            width: '100%', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '12px', 
            borderRadius: '10px', 
            fontSize: '13px',
            background: isActive ? 'linear-gradient(135deg, #00f0ff 0%, #be58ff 100%)' : 'rgba(255,255,255,0.05)',
            color: isActive ? '#000' : 'rgba(255,255,255,0.2)',
            boxShadow: isActive ? '0 4px 15px rgba(0,0,0,0.3)' : 'none',
            cursor: isActive ? 'pointer' : 'not-allowed',
            border: 'none',
            transition: 'all 0.3s ease'
          }}
        >
          <Rocket size={14} /> DEPLOY AGENT
        </button>
      </div>
    </div>
  );
}
