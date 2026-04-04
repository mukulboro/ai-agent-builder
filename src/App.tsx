import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'

// ─── Custom Hooks ───
import { useAgentData } from './hooks/useAgentData'
import { useToast } from './hooks/useToast'
import { useSessionTimer } from './hooks/useSessionTimer'
import { useTheme } from './hooks/useTheme'

// ─── Components ───
import DraggableCard from './components/DraggableCard'
import DropZone from './components/DropZone'
import SearchInput from './components/SearchInput'
import CompletenessBar from './components/CompletenessBar'
import ToastContainer from './components/ToastContainer'
import MobileDock from './components/MobileDock'
import DeveloperProfileModal from './components/DeveloperProfileModal'
import InteractiveCV from './components/InteractiveCV'
import AboutProjectModal from './components/AboutProjectModal'

// ─── Types & Constants ───
import type { SavedAgent, DragItem } from './types'
import {
  PROVIDERS,
  SKILL_ICONS, LAYER_ICONS, PROVIDER_ICONS, PROFILE_ICONS,
  getSkillAccent, getLayerAccent, getIconForItem,
} from './constants'

import './App.css'

// ═══════════════════════════════════════════════════════════
// App Component
// ═══════════════════════════════════════════════════════════

function App() {
  // ─── Data fetching (custom hook) ───────────────────
  const { data, loading, error, refetch } = useAgentData()

  // ─── Toast system (custom hook) ────────────────────
  const { toasts, showToast, dismissToast } = useToast()

  // ─── Session timer (custom hook) ───────────────────
  const { formatted: sessionFormatted } = useSessionTimer()

  // ─── Theme toggle (custom hook) ────────────────────
  const { theme, toggleTheme } = useTheme()

  // ─── Agent builder state ───────────────────────────
  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false)

  // ─── Search state ──────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')

  // ─── DnD state ─────────────────────────────────────
  const [activeDragItem, setActiveDragItem] = useState<DragItem | null>(null)

  // ─── Modal state ───────────────────────────────────
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; isClearAll: boolean; index: number | null }>({ isOpen: false, isClearAll: false, index: null })

  // ─── BUG FIX #3: Ref for stale closure ────────────
  // The original analytics interval captured agentName = '' in its
  // closure due to empty [] deps, and never saw updated values.
  // Using a ref lets us always read the current value inside the interval.
  const agentNameRef = useRef(agentName)
  useEffect(() => {
    agentNameRef.current = agentName
  }, [agentName])

  // ─── Load saved agents from localStorage ──────────
  useEffect(() => {
    const saved = localStorage.getItem('savedAgents')
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved agents', e)
      }
    }
  }, [])

  // ─── Analytics heartbeat (uses ref — bug fix #3) ──
  useEffect(() => {
    const interval = setInterval(() => {
      const name = agentNameRef.current
      if (name) {
        console.log(`[Analytics Heartbeat] Working on: "${name}"`)
      } else {
        console.log(`[Analytics Heartbeat] Unnamed agent draft...`)
      }
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  // ─── DnD configuration ────────────────────────────
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveDragItem(event.active.data.current as DragItem)
  }, [])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveDragItem(null)
    const { active, over } = event
    if (!over) return

    const item = active.data.current as DragItem
    const zoneId = over.id as string

    if (item.type === 'profile' && zoneId === 'zone-profile') {
      setSelectedProfile(item.id)
    } else if (item.type === 'skill' && zoneId === 'zone-skills') {
      setSelectedSkills(prev => prev.includes(item.id) ? prev : [...prev, item.id])
    } else if (item.type === 'layer' && zoneId === 'zone-layers') {
      // BUG FIX #2: Original code mutated state array directly:
      //   selectedLayers.push(layerId)       ← mutation!
      //   setSelectedLayers(selectedLayers)   ← same ref → no re-render
      setSelectedLayers(prev => prev.includes(item.id) ? prev : [...prev, item.id])
    } else if (item.type === 'provider' && zoneId === 'zone-provider') {
      setSelectedProvider(item.id)
    } else {
      // Show error toast if dropped into the wrong area
      const zoneName = zoneId.replace('zone-', '')
      showToast(`Cannot place a ${item.type} into the ${zoneName} zone!`, 'error')
    }
  }, [showToast])

  const handleDragCancel = useCallback(() => setActiveDragItem(null), [])

  // ─── Click-to-add handler (accessibility alt) ─────
  const handleClickAdd = useCallback((item: DragItem) => {
    switch (item.type) {
      case 'profile':
        setSelectedProfile(item.id)
        break
      case 'skill':
        setSelectedSkills(prev => prev.includes(item.id) ? prev : [...prev, item.id])
        break
      case 'layer':
        setSelectedLayers(prev => prev.includes(item.id) ? prev : [...prev, item.id])
        break
      case 'provider':
        setSelectedProvider(item.id)
        break
    }
    showToast(`Added "${item.label}"`, 'info')
  }, [showToast])

  // ─── Save / Load / Delete ─────────────────────────
  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      showToast('Please enter a name for your agent.', 'error')
      return
    }
    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }
    setSavedAgents(prev => {
      const updated = [...prev, newAgent]
      localStorage.setItem('savedAgents', JSON.stringify(updated))
      return updated
    })
    setAgentName('')
    showToast(`Agent "${newAgent.name}" saved!`)
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, showToast])

  const handleLoadAgent = useCallback((agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills([...(agent.skillIds || [])])
    setSelectedLayers([...(agent.layerIds || [])])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
    showToast(`Loaded "${agent.name}"`)
  }, [showToast])

  const confirmDelete = useCallback(() => {
    if (deleteModal.isClearAll) {
      setSavedAgents([])
      localStorage.removeItem('savedAgents')
      showToast('All agents cleared')
    } else if (deleteModal.index !== null) {
      setSavedAgents(prev => {
        const updated = prev.filter((_, i) => i !== deleteModal.index)
        localStorage.setItem('savedAgents', JSON.stringify(updated))
        return updated
      })
      showToast('Agent deleted')
    }
    setDeleteModal({ isOpen: false, isClearAll: false, index: null })
  }, [deleteModal, showToast])

  const handleDeleteAgent = useCallback((index: number) => {
    setDeleteModal({ isOpen: true, isClearAll: false, index })
  }, [])

  const handleClearAll = useCallback(() => {
    setDeleteModal({ isOpen: true, isClearAll: true, index: null })
  }, [])

  const handleResetCanvas = useCallback(() => {
    setSelectedProfile('')
    setSelectedSkills([])
    setSelectedLayers([])
    setSelectedProvider('')
    setAgentName('')
    showToast('Canvas cleared', 'info')
  }, [showToast])

  // ─── Export agent config as JSON ──────────────────
  const handleExportJSON = useCallback(() => {
    const config = {
      name: agentName || 'Untitled Agent',
      profile: selectedProfile
        ? data?.agentProfiles.find(p => p.id === selectedProfile)?.name
        : null,
      skills: selectedSkills.map(id => data?.skills.find(s => s.id === id)?.name).filter(Boolean),
      layers: selectedLayers.map(id => data?.layers.find(l => l.id === id)?.name).filter(Boolean),
      provider: selectedProvider || null,
    }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(agentName || 'agent').replace(/\s+/g, '_').toLowerCase()}_config.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Config exported as JSON!')
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, data, showToast])

  // Scroll to canvas on mobile
  const handleScrollToCanvas = useCallback(() => {
    document.getElementById('canvas-panel')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // ─── Memoized drag item lists ─────────────────────
  const profileDragItems: DragItem[] = useMemo(() =>
    data?.agentProfiles.map(p => ({
      id: p.id, type: 'profile' as const,
      label: p.name, description: p.description,
    })) || []
  , [data])

  const skillDragItems: DragItem[] = useMemo(() =>
    data?.skills.map(s => ({
      id: s.id, type: 'skill' as const,
      label: s.name, description: s.description, category: s.category,
    })) || []
  , [data])

  const layerDragItems: DragItem[] = useMemo(() =>
    data?.layers.map(l => ({
      id: l.id, type: 'layer' as const,
      label: l.name, description: l.description, category: l.type,
    })) || []
  , [data])

  const providerDragItems: DragItem[] = useMemo(() =>
    PROVIDERS.map(p => ({
      id: p, type: 'provider' as const,
      label: p, description: `Use ${p} as the AI provider`,
    }))
  , [])

  // Helper to filter items based on the search query
  const filterItems = useCallback((items: DragItem[]) => {
    if (!searchQuery.trim()) return items
    const q = searchQuery.toLowerCase()
    return items.filter(
      item =>
        item.label.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
    )
  }, [searchQuery])

  // ─── Loading state ────────────────────────────────
  if (loading && !data) {
    return (
      <div className="app-container">
        <div className="loading-container">
          <div className="loading-spinner" />
          <p className="loading-text">Loading agent configuration...</p>
        </div>
      </div>
    )
  }

  // ─── Render ───────────────────────────────────────
  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="app-container">
        {/* ── Header ── */}
        <header className="app-header" id="app-header">
          <div className="header-left">
            <h1 className="app-title">AI Agent Builder</h1>
            <p className="app-subtitle">Design your custom AI personality and capability set</p>
          </div>
          <div className="header-actions">
            <div className="session-badge" aria-label="Session timer">
              <span className="session-dot" />
              Session {sessionFormatted}
            </div>
            <button className="btn btn-sm" onClick={toggleTheme} title="Toggle Theme" style={{ width: '36px', padding: 0 }}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button className="btn btn-icon" onClick={() => setIsAboutModalOpen(true)} title="About Project">
              ℹ️
            </button>
            <button className="btn btn-primary" onClick={() => setIsProfileModalOpen(true)}>
              👤 Profile
            </button>
            <button className="btn" onClick={refetch} disabled={loading} id="reload-btn">
              {loading ? '⟳ Fetching...' : '⟳ Reload'}
            </button>
          </div>
        </header>

        {error && (
          <div className="error-banner" role="alert">
            <span>⚠️</span>
            <span>{error}</span>
            <button className="btn btn-sm" onClick={refetch}>Retry</button>
          </div>
        )}

        {data && (
          <main className="main-content">
            {/* ═══════════ LEFT: Component Library ═══════════ */}
            <aside className="glass-panel library-panel" id="library-panel">
              <SearchInput
                query={searchQuery}
                setQuery={setSearchQuery}
                placeholder="Search all components..."
              />

              {/* Profiles */}
              {filterItems(profileDragItems).length > 0 && (
                <section className="library-section">
                  <div className="library-section-title">🤖 Profiles</div>
                  {filterItems(profileDragItems).map(item => (
                    <DraggableCard
                      key={item.id}
                      item={item}
                      accent="cyan"
                      icon={getIconForItem(item.type, item.id)}
                      isSelected={selectedProfile === item.id}
                      onClickAdd={handleClickAdd}
                    />
                  ))}
                </section>
              )}

              {/* Skills */}
              {filterItems(skillDragItems).length > 0 && (
                <section className="library-section">
                  <div className="library-section-title">⚡ Skills</div>
                  {filterItems(skillDragItems).map(item => (
                    <DraggableCard
                      key={item.id}
                      item={item}
                      accent={getSkillAccent(item.category || '')}
                      icon={getIconForItem(item.type, item.id)}
                      isSelected={selectedSkills.includes(item.id)}
                      onClickAdd={handleClickAdd}
                    />
                  ))}
                </section>
              )}

              {/* Layers */}
              {filterItems(layerDragItems).length > 0 && (
                <section className="library-section">
                  <div className="library-section-title">🧩 Personality Layers</div>
                  {filterItems(layerDragItems).map(item => (
                    <DraggableCard
                      key={item.id}
                      item={item}
                      accent={getLayerAccent(item.category || '')}
                      icon={getIconForItem(item.type, item.id)}
                      isSelected={selectedLayers.includes(item.id)}
                      onClickAdd={handleClickAdd}
                    />
                  ))}
                </section>
              )}

              {/* Providers */}
              {filterItems(providerDragItems).length > 0 && (
                <section className="library-section">
                  <div className="library-section-title">☁️ AI Providers</div>
                  {filterItems(providerDragItems).map(item => (
                    <DraggableCard
                      key={item.id}
                      item={item}
                      accent="purple"
                      icon={getIconForItem(item.type, item.id)}
                      isSelected={selectedProvider === item.id}
                      onClickAdd={handleClickAdd}
                    />
                  ))}
                </section>
              )}

              {searchQuery && 
                filterItems(profileDragItems).length === 0 &&
                filterItems(skillDragItems).length === 0 &&
                filterItems(layerDragItems).length === 0 &&
                filterItems(providerDragItems).length === 0 && (
                <div className="search-empty">No matches for "{searchQuery}"</div>
              )}
            </aside>

            {/* ═══════════ RIGHT: Agent Canvas ═══════════ */}
            <section className="canvas-panel" id="canvas-panel">
              <div className="glass-panel" style={{ flex: 1 }}>
                {/* Canvas Header */}
                <div className="canvas-header">
                  <h2 className="canvas-title">Agent Canvas</h2>
                  <div className="canvas-actions">
                    <button className="btn btn-sm" onClick={handleExportJSON} title="Export config as JSON">
                      ↓ Export
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={handleResetCanvas}>
                      ✕ Clear
                    </button>
                  </div>
                </div>

                {/* Completeness Bar */}
                <CompletenessBar
                  hasProfile={!!selectedProfile}
                  skillCount={selectedSkills.length}
                  layerCount={selectedLayers.length}
                  hasProvider={!!selectedProvider}
                />

                {/* Drop Zones */}
                <div className="canvas-zones">
                  {/* Profile Zone */}
                  <DropZone
                    id="zone-profile"
                    label="Base Profile"
                    icon="🤖"
                    accepts="profile"
                    isEmpty={!selectedProfile}
                    emptyText="Drag a profile here to set the agent's base personality"
                  >
                    {selectedProfile && data && (() => {
                      const p = data.agentProfiles.find(x => x.id === selectedProfile)
                      return p ? (
                        <div className="profile-selected-card">
                          <div className="profile-avatar">{PROFILE_ICONS[p.id] || '🤖'}</div>
                          <div className="profile-details">
                            <div className="profile-name">{p.name}</div>
                            <div className="profile-desc">{p.description}</div>
                          </div>
                          <button
                            className="btn btn-icon btn-danger"
                            onClick={() => setSelectedProfile('')}
                            title="Remove profile"
                          >
                            ✕
                          </button>
                        </div>
                      ) : null
                    })()}
                  </DropZone>

                  {/* Skills Zone */}
                  <DropZone
                    id="zone-skills"
                    label={`Skills (${selectedSkills.length})`}
                    icon="⚡"
                    accepts="skill"
                    isEmpty={selectedSkills.length === 0}
                    emptyText="Drag skills here to add capabilities"
                  >
                    {selectedSkills.map(skillId => {
                      const skill = data.skills.find(s => s.id === skillId)
                      return skill ? (
                        <div key={skillId} className="selected-chip">
                          <span>{SKILL_ICONS[skillId] || '⚡'}</span>
                          <span>{skill.name}</span>
                          <button
                            className="chip-remove"
                            onClick={() => setSelectedSkills(prev => prev.filter(id => id !== skillId))}
                            title="Remove skill"
                          >
                            ✕
                          </button>
                        </div>
                      ) : null
                    })}
                  </DropZone>

                  {/* Layers Zone */}
                  <DropZone
                    id="zone-layers"
                    label={`Personality Layers (${selectedLayers.length})`}
                    icon="🧩"
                    accepts="layer"
                    isEmpty={selectedLayers.length === 0}
                    emptyText="Drag layers here to customize behavior"
                  >
                    {selectedLayers.map(layerId => {
                      const layer = data.layers.find(l => l.id === layerId)
                      return layer ? (
                        <div key={layerId} className="selected-chip">
                          <span>{LAYER_ICONS[layerId] || '🧩'}</span>
                          <span>{layer.name}</span>
                          <button
                            className="chip-remove"
                            onClick={() => setSelectedLayers(prev => prev.filter(id => id !== layerId))}
                            title="Remove layer"
                          >
                            ✕
                          </button>
                        </div>
                      ) : null
                    })}
                  </DropZone>

                  {/* Provider Zone */}
                  <DropZone
                    id="zone-provider"
                    label="AI Provider"
                    icon="☁️"
                    accepts="provider"
                    isEmpty={!selectedProvider}
                    emptyText="Drag a provider here to power your agent"
                  >
                    {selectedProvider && (
                      <div className="provider-selected-card">
                        <div className="provider-logo">{PROVIDER_ICONS[selectedProvider] || '☁️'}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600 }}>{selectedProvider}</div>
                          <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                            Selected as AI provider
                          </div>
                        </div>
                        <button
                          className="btn btn-icon btn-danger"
                          onClick={() => setSelectedProvider('')}
                          title="Remove provider"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </DropZone>
                </div>

                {/* Save Section */}
                <div className="save-section">
                  <h3 className="save-section-title">💾 Save This Agent</h3>
                  <div className="save-row">
                    <input
                      id="agent-name-input"
                      type="text"
                      className="save-input"
                      placeholder="Enter agent name..."
                      value={agentName}
                      onChange={e => setAgentName(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSaveAgent()}
                    />
                    <button className="btn btn-primary" onClick={handleSaveAgent} id="save-agent-btn">
                      Save Agent
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
        )}

        {/* ═══════════ Saved Agents ═══════════ */}
        {savedAgents.length > 0 && (
          <section className="saved-agents-section" id="saved-agents">
            <div className="saved-agents-header">
              <h2 className="saved-agents-title">
                📦 Saved Agents
                <span className="saved-count">{savedAgents.length}</span>
              </h2>
              <button className="btn btn-sm btn-danger" onClick={handleClearAll}>
                Clear All
              </button>
            </div>
            <div className="saved-agents-grid">
              {savedAgents.map((agent, index) => (
                <div key={`${agent.name}-${index}`} className="glass-panel saved-agent-card">
                  <div className="saved-agent-name">{agent.name}</div>
                  <div className="saved-agent-detail">
                    <span className="detail-label">Profile</span>
                    <span className="detail-value">
                      {data?.agentProfiles.find(p => p.id === agent.profileId)?.name || 'None'}
                    </span>
                  </div>
                  <div className="saved-agent-detail">
                    <span className="detail-label">Skills</span>
                    <span className="detail-value">{agent.skillIds?.length || 0} included</span>
                  </div>
                  <div className="saved-agent-detail">
                    <span className="detail-label">Layers</span>
                    <span className="detail-value">{agent.layerIds?.length || 0} included</span>
                  </div>
                  <div className="saved-agent-detail">
                    <span className="detail-label">Provider</span>
                    <span className="detail-value">{agent.provider || 'None'}</span>
                  </div>
                  <div className="saved-agent-actions">
                    <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => handleLoadAgent(agent)}>
                      Load
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDeleteAgent(index)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Interactive CV Game ── */}
        <InteractiveCV />
      </div>

      {/* ── Developer Profile Modal ── */}
      <DeveloperProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />

      {/* ── About Project Modal ── */}
      <AboutProjectModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
      />

      {/* ── Drag Overlay ── */}
      <DragOverlay dropAnimation={null}>
        {activeDragItem ? (
          <div className="drag-overlay-card">
            <div className="card-icon" data-accent="cyan">
              {getIconForItem(activeDragItem.type, activeDragItem.id)}
            </div>
            <div className="card-info">
              <span className="card-name">{activeDragItem.label}</span>
            </div>
          </div>
        ) : null}
      </DragOverlay>

      {/* ── Mobile UI Dock ── */}
      <MobileDock
        hasProfile={!!selectedProfile}
        skillsCount={selectedSkills.length}
        layersCount={selectedLayers.length}
        hasProvider={!!selectedProvider}
        onDockClick={handleScrollToCanvas}
      />

      {/* ── Confirmation Modal ── */}
      {deleteModal.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <h3 className="modal-title">
              {deleteModal.isClearAll ? 'Clear All Agents' : 'Delete Agent'}
            </h3>
            <p className="modal-text">
              {deleteModal.isClearAll 
                ? 'Are you sure you want to clear all saved agents? This action cannot be undone.'
                : 'Are you sure you want to delete this agent? This action cannot be undone.'}
            </p>
            <div className="modal-actions">
              <button className="btn" onClick={() => setDeleteModal({ isOpen: false, isClearAll: false, index: null })}>Cancel</button>
              <button className="btn btn-danger" onClick={confirmDelete}>
                {deleteModal.isClearAll ? 'Yes, Clear All' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toasts ── */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </DndContext>
  )
}

export default App
