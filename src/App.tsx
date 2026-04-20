import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  DndContext,
  closestCenter,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  Plus, 
  Zap, 
  Save, 
  Clock, 
  Loader2, 
  RefreshCw, 
  Trash2,
  CheckCircle,
  AlertCircle,
  Info,
  Edit2,
  X,
  Sparkles,
  User,
  Bot,
  Settings,
  ChevronRight,
  Star,
  Award,
  Code,
  Database,
  Mail,
  Calendar,
  FileText,
  Image,
  Search,
  Globe,
  GitBranch,
  Share2,
  GripVertical
} from 'lucide-react';

// Types
interface AgentProfile {
  id: string;
  name: string;
  description: string;
}

interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface AgentData {
  agentProfiles: AgentProfile[];
  skills: Skill[];
}

interface SavedAgent {
  id: string;
  name: string;
  profileId: string;
  skillIds: string[];
  provider?: string;
  createdAt: number;
}

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

// Constants
const STORAGE_KEY = 'ai_agent_builder_agents';
const PROVIDERS = [
  { name: 'ChatGPT', emoji: '֎', color: '#10a37f', description: 'Most capable' },
  { name: 'Claude', emoji: '✴️', color: '#d97757', description: 'Creative work' },
  { name: 'Gemini', emoji: '✨', color: '#4285f4', description: 'Fast & efficient' },
  { name: 'DeepSeek', emoji: '🐋', color: '#0066cc', description: 'Specialized analysis' },
  { name: 'Kimi', emoji: '🅺', color: '#ec4899', description: 'Great conversations' },
  { name: 'Others', emoji: '🌍', color: '#7bddbc', description: 'Professional choice' }
];

// Helper function to get skill icon
const getSkillIcon = (name: string, size = 14) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('code') || lowerName.includes('execution')) return <Code size={size} />;
  if (lowerName.includes('database') || lowerName.includes('query')) return <Database size={size} />;
  if (lowerName.includes('email')) return <Mail size={size} />;
  if (lowerName.includes('calendar')) return <Calendar size={size} />;
  if (lowerName.includes('pdf')) return <FileText size={size} />;
  if (lowerName.includes('image')) return <Image size={size} />;
  if (lowerName.includes('search') || lowerName.includes('web')) return <Search size={size} />;
  if (lowerName.includes('scraping')) return <Globe size={size} />;
  if (lowerName.includes('git')) return <GitBranch size={size} />;
  if (lowerName.includes('social')) return <Share2 size={size} />;
  return <Zap size={size} />;
};

// Draggable Skill Component
const DraggableSkillItem: React.FC<{
  id: string;
  name: string;
  category: string;
  onRemove: (id: string) => void;
}> = ({ id, name, category, onRemove }) => {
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

  const getCategoryBadge = (cat: string) => {
    if (cat === 'action') return { label: 'Action', color: '#ef4444' };
    return { label: 'Data', color: '#3b82f6' };
  };

  const badge = getCategoryBadge(category);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="selected-skill-item"
    >
      <div className="drag-handle" {...attributes} {...listeners}>
        <GripVertical size={14} />
      </div>
      <div className="skill-icon-small">
        {getSkillIcon(name, 12)}
      </div>
      <div style={{ flex: 1 }}>
        <div className="skill-name-small">{name}</div>
        <span className="skill-badge" style={{ background: badge.color }}>{badge.label}</span>
      </div>
      <button onClick={() => onRemove(id)} className="remove-btn-small">
        <X size={12} />
      </button>
    </div>
  );
};

// Toast Component
const ToastNotification: React.FC<{ toast: Toast; onClose: () => void }> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle size={14} />,
    error: <AlertCircle size={14} />,
    warning: <AlertCircle size={14} />,
    info: <Info size={14} />,
  };

  const colors = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        background: colors[toast.type],
        color: 'white',
        padding: '8px 16px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '12px',
        fontWeight: '500',
      }}
    >
      {icons[toast.type]}
      <span>{toast.message}</span>
    </div>
  );
};

// Edit Modal
const EditAgentModal: React.FC<{
  agent: SavedAgent | null;
  onClose: () => void;
  onSave: (id: string, newName: string) => void;
}> = ({ agent, onClose, onSave }) => {
  const [newName, setNewName] = useState(agent?.name || '');

  if (!agent) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim() && newName !== agent.name) {
      onSave(agent.id, newName.trim());
    }
    onClose();
  };

  const inputId = "edit-agent-input";

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          width: '90%',
          maxWidth: '380px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>Edit Agent Name</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
            <X size={16} color="#94a3b8" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor={inputId} style={{ display: 'block', fontSize: '12px', fontWeight: '500', marginBottom: '6px', color: '#475569' }}>Agent Name</label>
          <input
            id={inputId}
            name="agentName"
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              fontSize: '13px',
              marginBottom: '16px',
            }}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ flex: 1, padding: '8px', background: '#f1f5f9', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ flex: 1, padding: '8px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Delete Modal
const DeleteConfirmModal: React.FC<{
  agentName: string;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ agentName, onConfirm, onCancel }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onCancel}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          width: '90%',
          maxWidth: '350px',
          textAlign: 'center',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ width: '40px', height: '40px', background: '#fee2e2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
          <Trash2 size={18} color="#dc2626" />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b', marginBottom: '6px' }}>Delete Agent?</h3>
        <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '20px' }}>
          Delete <strong>"{agentName}"</strong> permanently?
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={onCancel} style={{ flex: 1, padding: '8px', background: '#f1f5f9', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}>Cancel</button>
          <button onClick={onConfirm} style={{ flex: 1, padding: '8px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}>Delete</button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [agentName, setAgentName] = useState('');
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  const [sessionTime, setSessionTime] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [editingAgent, setEditingAgent] = useState<SavedAgent | null>(null);
  const [deletingAgent, setDeletingAgent] = useState<{ id: string; name: string } | null>(null);

  // Generate unique ID using timestamp + random + counter
  let toastCounter = 0;
  const generateUniqueId = useCallback(() => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}-${++toastCounter}`;
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = generateUniqueId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 2500);
  }, [generateUniqueId]);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const interval = setInterval(() => setSessionTime(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setSavedAgents(parsed);
      }
    } catch (e) {
      console.error('Failed to load saved agents:', e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAgents));
    }
  }, [savedAgents, isInitialized]);

  const fetchAPI = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const response = await fetch('/data.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const jsonData: AgentData = await response.json();
      setData(jsonData);
      setSelectedProfile('');
      setSelectedSkills([]);
      setSelectedProvider('');
      setAgentName('');
      showToast('Configuration loaded', 'success');
    } catch (err: any) {
      setError(err.message || 'Failed to fetch');
      showToast('Failed to load configuration', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchAPI();
  }, []);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = selectedSkills.indexOf(active.id as string);
    const newIndex = selectedSkills.indexOf(over.id as string);
    
    if (oldIndex !== -1 && newIndex !== -1) {
      setSelectedSkills(arrayMove(selectedSkills, oldIndex, newIndex));
    }
  };

  const handleAddSkill = (skillId: string) => {
    if (!selectedSkills.includes(skillId)) {
      setSelectedSkills(prev => [...prev, skillId]);
      const skill = data?.skills.find(s => s.id === skillId);
      showToast(`Added: ${skill?.name}`, 'success');
    }
  };

  const handleRemoveSkill = (skillId: string) => {
    setSelectedSkills(prev => prev.filter(id => id !== skillId));
    const skill = data?.skills.find(s => s.id === skillId);
    showToast(`Removed: ${skill?.name}`, 'info');
  };

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      showToast('Please enter an agent name', 'warning');
      return;
    }
    if (!selectedProfile) {
      showToast('Please select a profile', 'warning');
      return;
    }

    const existingAgent = savedAgents.find(a => a.name.toLowerCase() === agentName.trim().toLowerCase());
    if (existingAgent) {
      showToast(`Agent "${agentName}" already exists`, 'warning');
      return;
    }

    const newAgent: SavedAgent = {
      id: Date.now().toString(),
      name: agentName.trim(),
      profileId: selectedProfile,
      skillIds: [...selectedSkills],
      provider: selectedProvider || undefined,
      createdAt: Date.now(),
    };
    
    setSavedAgents(prev => [...prev, newAgent]);
    setAgentName('');
    showToast(`Agent "${newAgent.name}" saved!`, 'success');
  };

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId);
    setSelectedSkills([...agent.skillIds]);
    setSelectedProvider(agent.provider || '');
    setAgentName(agent.name);
    showToast(`Loaded "${agent.name}"`, 'success');
  };

  const handleUpdateAgentName = (id: string, newName: string) => {
    setSavedAgents(prev => prev.map(agent => 
      agent.id === id ? { ...agent, name: newName } : agent
    ));
    showToast(`Renamed to "${newName}"`, 'success');
  };

  const availableSkills = useMemo(() => 
    data?.skills.filter(skill => !selectedSkills.includes(skill.id)) || [],
    [data, selectedSkills]
  );

  const selectedProfileData = useMemo(() => 
    data?.agentProfiles.find(p => p.id === selectedProfile),
    [data, selectedProfile]
  );

  const selectedSkillsData = useMemo(() => 
    selectedSkills.map(id => data?.skills.find(s => s.id === id)).filter(Boolean) as Skill[],
    [data, selectedSkills]
  );

  const profileSelectId = "profile-select";
  const agentNameInputId = "agent-save-input";

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .skill-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 10px 14px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .skill-card:hover {
          background: #f8fafc;
          transform: translateX(4px);
          border-color: #cbd5e1;
        }
        
        .selected-skill-item {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 10px 12px;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.2s ease;
        }
        .selected-skill-item:hover {
          box-shadow: 0 2px 6px rgba(0,0,0,0.06);
          border-color: #cbd5e1;
        }
        
        .drag-handle {
          cursor: grab;
          color: #94a3b8;
          display: flex;
          align-items: center;
          padding: 2px;
        }
        .drag-handle:active { cursor: grabbing; }
        
        .skill-icon-small {
          width: 24px;
          height: 24px;
          background: #f1f5f9;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4f46e5;
        }
        
        .skill-name-small {
          font-weight: 500;
          font-size: 12px;
          color: #1e293b;
          margin-bottom: 2px;
        }
        
        .skill-badge {
          font-size: 9px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 20px;
          color: white;
        }
        
        .remove-btn-small {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
          color: #94a3b8;
          transition: all 0.2s;
        }
        .remove-btn-small:hover {
          background: #fee2e2;
          color: #dc2626;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .two-columns { grid-template-columns: 1fr !important; }
        }
        
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 3px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <header style={{ background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.08)', padding: '14px 24px', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700', background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={20} /> AI Agent Builder
            </h1>
            <p style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>Build custom AI agents with drag-and-drop</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button onClick={fetchAPI} disabled={loading} style={{ background: '#4f46e5', color: 'white', padding: '6px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', opacity: loading ? 0.6 : 1 }}>
              <RefreshCw size={12} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
              {loading ? 'Loading...' : 'Reload'}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#f1f5f9', padding: '5px 10px', borderRadius: '8px' }}>
              <Clock size={12} color="#64748b" />
              <span style={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: '500', color: '#475569' }}>{formatTime(sessionTime)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px' }}>
        {error && (
          <div style={{ marginBottom: '20px', padding: '10px 14px', background: '#fef2f2', borderRadius: '10px', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
            <AlertCircle size={14} /> {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '16px' }}>
            <Loader2 size={32} style={{ animation: 'spin 1s linear infinite', margin: '0 auto', color: '#4f46e5' }} />
            <p style={{ marginTop: '12px', color: '#64748b', fontSize: '13px' }}>Loading configuration...</p>
          </div>
        ) : data ? (
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="two-columns">
              {/* LEFT COLUMN */}
              <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', background: '#faf5ff' }}>
                  <h2 style={{ fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b' }}>
                    <Plus size={16} /> Available Components
                  </h2>
                </div>
                <div style={{ padding: '20px' }}>
                  {/* Profile Selection */}
                  <div style={{ marginBottom: '20px' }}>
                    <label htmlFor={profileSelectId} style={{ display: 'block', fontWeight: '600', marginBottom: '6px', fontSize: '12px', color: '#475569' }}>Base Profile</label>
                    <select
                      id={profileSelectId}
                      name="profile"
                      value={selectedProfile}
                      onChange={(e) => setSelectedProfile(e.target.value)}
                      style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '12px', background: 'white' }}
                    >
                      <option value="">Select a profile</option>
                      {data.agentProfiles.map(profile => (
                        <option key={profile.id} value={profile.id}>{profile.name}</option>
                      ))}
                    </select>
                    {selectedProfileData && (
                      <div style={{ marginTop: '10px', padding: '10px', background: '#f0fdf4', borderRadius: '10px', borderLeft: '3px solid #10b981' }}>
                        <p style={{ fontSize: '11px', color: '#166534', lineHeight: '1.4' }}>{selectedProfileData.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Skills */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <label style={{ fontWeight: '600', fontSize: '12px', color: '#475569' }}>Skills ({availableSkills.length} available)</label>
                      <span style={{ fontSize: '9px', color: '#94a3b8', background: '#f1f5f9', padding: '2px 8px', borderRadius: '20px' }}>Click to add</span>
                    </div>
                    <div style={{ maxHeight: '360px', overflowY: 'auto', paddingRight: '4px' }}>
                      {availableSkills.map(skill => (
                        <div key={skill.id} onClick={() => handleAddSkill(skill.id)} className="skill-card">
                          <div style={{ width: '24px', height: '24px', background: '#f1f5f9', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {getSkillIcon(skill.name, 12)}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: '500', fontSize: '12px', color: '#1e293b' }}>{skill.name}</div>
                            <div style={{ fontSize: '9px', color: '#64748b', marginTop: '1px' }}>{skill.category}</div>
                          </div>
                          <ChevronRight size={12} color="#94a3b8" />
                        </div>
                      ))}
                      {availableSkills.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
                          <Award size={28} style={{ margin: '0 auto 10px', opacity: 0.5 }} />
                          <p style={{ fontSize: '12px' }}>All skills added!</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Provider Selection */}
                  <div>
                    <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', fontSize: '12px', color: '#475569' }}>AI Provider</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                      {PROVIDERS.map(provider => (
                        <div
                          key={provider.name}
                          onClick={() => setSelectedProvider(provider.name)}
                          style={{
                            padding: '8px',
                            borderRadius: '10px',
                            border: selectedProvider === provider.name ? `2px solid ${provider.color}` : '1px solid #e2e8f0',
                            background: selectedProvider === provider.name ? `${provider.color}08` : 'white',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: '20px', marginBottom: '4px' }}>{provider.emoji}</div>
                          <div style={{ fontWeight: '600', fontSize: '11px', color: '#1e293b' }}>{provider.name}</div>
                          <div style={{ fontSize: '8px', color: '#64748b', marginTop: '2px' }}>{provider.description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', background: '#faf5ff' }}>
                  <h2 style={{ fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', color: '#1e293b' }}>
                    <Zap size={16} /> Current Configuration
                  </h2>
                </div>
                <div style={{ padding: '20px' }}>
                  {/* Profile Display */}
                  <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '12px', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                      <User size={12} color="#4f46e5" />
                      <h3 style={{ fontWeight: '600', fontSize: '10px', color: '#4f46e5', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Selected Profile</h3>
                    </div>
                    {selectedProfileData ? (
                      <>
                        <p style={{ fontWeight: '600', fontSize: '13px', color: '#1e293b', marginBottom: '2px' }}>{selectedProfileData.name}</p>
                        <p style={{ fontSize: '11px', color: '#64748b', lineHeight: '1.4' }}>{selectedProfileData.description}</p>
                      </>
                    ) : (
                      <p style={{ color: '#94a3b8', fontSize: '12px', textAlign: 'center', padding: '12px' }}>No profile selected</p>
                    )}
                  </div>

                  {/* Selected Skills */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <h3 style={{ fontWeight: '600', fontSize: '12px', color: '#475569' }}>Selected Skills ({selectedSkills.length})</h3>
                      <span style={{ fontSize: '9px', color: '#94a3b8', background: '#f1f5f9', padding: '2px 8px', borderRadius: '20px' }}>Drag to reorder</span>
                    </div>
                    <SortableContext items={selectedSkills} strategy={verticalListSortingStrategy}>
                      <div style={{ minHeight: '120px' }}>
                        {selectedSkillsData.length > 0 ? (
                          selectedSkillsData.map((skill) => (
                            <DraggableSkillItem
                              key={skill.id}
                              id={skill.id}
                              name={skill.name}
                              category={skill.category}
                              onRemove={handleRemoveSkill}
                            />
                          ))
                        ) : (
                          <div style={{ border: '1px dashed #e2e8f0', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                            <Bot size={24} style={{ margin: '0 auto 8px', color: '#cbd5e1' }} />
                            <p style={{ color: '#94a3b8', fontSize: '12px' }}>No skills selected</p>
                            <p style={{ color: '#cbd5e1', fontSize: '10px', marginTop: '4px' }}>Click skills from left panel</p>
                          </div>
                        )}
                      </div>
                    </SortableContext>
                  </div>

                  {/* Provider Display */}
                  <div style={{ marginBottom: '20px', padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                      <Settings size={12} color="#64748b" />
                      <h3 style={{ fontWeight: '600', fontSize: '10px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Provider</h3>
                    </div>
                    {selectedProvider ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ fontSize: '24px' }}>{PROVIDERS.find(p => p.name === selectedProvider)?.emoji}</div>
                        <div>
                          <p style={{ fontWeight: '600', fontSize: '13px', color: '#1e293b' }}>{selectedProvider}</p>
                          <p style={{ fontSize: '10px', color: '#64748b' }}>{PROVIDERS.find(p => p.name === selectedProvider)?.description}</p>
                        </div>
                      </div>
                    ) : (
                      <p style={{ color: '#94a3b8', fontSize: '12px' }}>No provider selected</p>
                    )}
                  </div>

                  {/* Save Section */}
                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                    <label htmlFor={agentNameInputId} style={{ fontWeight: '600', fontSize: '12px', marginBottom: '8px', display: 'block', color: '#475569' }}>Save Agent</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input
                        id={agentNameInputId}
                        name="agentName"
                        type="text"
                        placeholder="Enter agent name..."
                        value={agentName}
                        onChange={(e) => setAgentName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSaveAgent()}
                        style={{ flex: 1, padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '10px', fontSize: '12px' }}
                      />
                      <button
                        onClick={handleSaveAgent}
                        style={{ background: '#10b981', color: 'white', padding: '8px 18px', borderRadius: '10px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500' }}
                      >
                        <Save size={13} /> Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DndContext>
        ) : null}

        {/* Saved Agents */}
        {savedAgents.length > 0 && (
          <div style={{ marginTop: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid #e2e8f0', background: '#faf5ff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Star size={14} color="#4f46e5" />
                <h2 style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b' }}>Saved Agents ({savedAgents.length})</h2>
              </div>
              <button onClick={() => { if (confirm('Delete all agents?')) setSavedAgents([]); }} style={{ background: '#ef4444', color: 'white', padding: '5px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Trash2 size={11} /> Clear All
              </button>
            </div>
            <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {savedAgents.map((agent) => {
                const profile = data?.agentProfiles.find(p => p.id === agent.profileId);
                const providerData = PROVIDERS.find(p => p.name === agent.provider);
                return (
                  <div key={agent.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px', transition: 'all 0.2s', background: 'white' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(-1px)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <h3 style={{ fontWeight: '600', fontSize: '14px', color: '#1e293b' }}>{agent.name}</h3>
                      <button onClick={() => setEditingAgent(agent)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
                        <Edit2 size={12} color="#64748b" />
                      </button>
                    </div>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '3px' }}>
                      Profile: {profile?.name || 'None'}
                    </p>
                    <p style={{ fontSize: '11px', color: '#64748b', marginBottom: '10px' }}>
                      Skills: {agent.skillIds.length} • Provider: {agent.provider || 'None'}
                      {providerData && <span style={{ marginLeft: '4px' }}>{providerData.emoji}</span>}
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleLoadAgent(agent)} style={{ flex: 1, background: '#4f46e5', color: 'white', padding: '6px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: '500' }}>Load</button>
                      <button onClick={() => setDeletingAgent({ id: agent.id, name: agent.name })} style={{ padding: '6px 12px', background: '#fee2e2', color: '#dc2626', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '11px' }}>Delete</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Toasts - FIXED: Using unique string IDs */}
      {toasts.map((toast) => (
        <ToastNotification key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
      
      {editingAgent && <EditAgentModal agent={editingAgent} onClose={() => setEditingAgent(null)} onSave={handleUpdateAgentName} />}
      {deletingAgent && (
        <DeleteConfirmModal
          agentName={deletingAgent.name}
          onConfirm={() => {
            setSavedAgents(prev => prev.filter(a => a.id !== deletingAgent.id));
            showToast(`Deleted "${deletingAgent.name}"`, 'info');
            setDeletingAgent(null);
          }}
          onCancel={() => setDeletingAgent(null)}
        />
      )}
    </div>
  );
}

export default App;