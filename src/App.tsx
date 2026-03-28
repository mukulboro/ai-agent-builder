import { useState, useEffect, useCallback, useRef } from 'react'
import './App.css'
import { CVModal } from './components/CVModal'

// ── Types ──────────────────────────────────────────────────────────────────────
interface AgentProfile { id: string; name: string; description: string }
interface Skill        { id: string; name: string; category: string; description: string }
interface Layer        { id: string; name: string; type: string; description: string }
interface AgentData    { agentProfiles: AgentProfile[]; skills: Skill[]; layers: Layer[] }
interface SavedAgent   { id: string; name: string; profileId: string; skillIds: string[]; layerIds: string[]; provider: string }

// ── Icon components (inline SVGs, no deps) ───────────────────────────────────
const GripIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
    <circle cx="9" cy="7" r="1.5"/><circle cx="15" cy="7" r="1.5"/>
    <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
    <circle cx="9" cy="17" r="1.5"/><circle cx="15" cy="17" r="1.5"/>
  </svg>
)
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
  </svg>
)
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const LoadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
)

// ── Category / type color maps ────────────────────────────────────────────────
const SKILL_COLORS: Record<string, string> = { information: '#3b82f6', action: '#8b5cf6' }
const LAYER_COLORS: Record<string, string> = {
  reasoning: '#f59e0b', personality: '#ec4899', context: '#10b981', formatting: '#06b6d4'
}
const PROVIDER_INFO: Record<string, { color: string; emoji: string }> = {
  Claude:   { color: '#d97706', emoji: '🟠' },
  ChatGPT:  { color: '#10b981', emoji: '🟢' },
  Gemini:   { color: '#3b82f6', emoji: '🔵' },
  DeepSeek: { color: '#8b5cf6', emoji: '🟣' },
  Kimi:     { color: '#ef4444', emoji: '🔴' },
}

// ── Draggable chip (skill or layer) ──────────────────────────────────────────
interface DraggableChipProps {
  id: string; label: string; sublabel: string; color: string
  onRemove: (id: string) => void
  onDragStart: (e: React.DragEvent, id: string) => void
  onDragOver: (e: React.DragEvent, id: string) => void
  onDrop: (e: React.DragEvent, id: string) => void
}
function DraggableChip({ id, label, sublabel, color, onRemove, onDragStart, onDragOver, onDrop }: DraggableChipProps) {
  const [isOver, setIsOver] = useState(false)
  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, id)}
      onDragOver={e => { e.preventDefault(); setIsOver(true); onDragOver(e, id) }}
      onDragLeave={() => setIsOver(false)}
      onDrop={e => { setIsOver(false); onDrop(e, id) }}
      className={`chip ${isOver ? 'chip--over' : ''}`}
      style={{ '--chip-color': color } as React.CSSProperties}
    >
      <span className="chip__grip"><GripIcon /></span>
      <span className="chip__dot" />
      <span className="chip__label">{label}</span>
      <span className="chip__sub">{sublabel}</span>
      <button className="chip__remove" onClick={() => onRemove(id)} aria-label={`Remove ${label}`}>
        <TrashIcon />
      </button>
    </div>
  )
}

// ── Browsable card grid (skills / layers palette) ─────────────────────────────
interface PaletteCardProps {
  id: string; name: string; meta: string; color: string; description: string
  selected: boolean; onToggle: (id: string) => void
}
function PaletteCard({ id, name, meta, color, description, selected, onToggle }: PaletteCardProps) {
  return (
    <button
      className={`palette-card ${selected ? 'palette-card--selected' : ''}`}
      style={{ '--card-color': color } as React.CSSProperties}
      onClick={() => onToggle(id)}
      title={description}
    >
      <span className="palette-card__dot" />
      <span className="palette-card__name">{name}</span>
      <span className="palette-card__meta">{meta}</span>
      {selected && <span className="palette-card__check"><CheckIcon /></span>}
    </button>
  )
}

// ── Main App ──────────────────────────────────────────────────────────────────
function App() {
  const [data, setData]       = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const [selectedProfile,  setSelectedProfile]  = useState<string>('')
  const [selectedSkills,   setSelectedSkills]   = useState<string[]>([])
  const [selectedLayers,   setSelectedLayers]   = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [agentName,        setAgentName]        = useState('')
  const [savedAgents,      setSavedAgents]      = useState<SavedAgent[]>([])
  const [saveSuccess,      setSaveSuccess]      = useState(false)
  const [activeTab,        setActiveTab]        = useState<'skills'|'layers'>('skills')
  const [cvOpen,           setCvOpen]           = useState(false)

  const dragItem = useRef<string | null>(null)

  // ── Bug fix #1: fetchAPI only called once on mount (not on every select) ──
  const fetchAPI = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise(r => setTimeout(r, delay))
      const response = await fetch('/data.json')
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const json: AgentData = await response.json()
      setData(json)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch agent data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAPI() }, [fetchAPI])

  // ── Bug fix #2: load saved agents from localStorage ───────────────────────
  useEffect(() => {
    try {
      const raw = localStorage.getItem('savedAgents')
      if (raw) setSavedAgents(JSON.parse(raw))
    } catch { /* ignore corrupt storage */ }
  }, [])

  // ── Bug fix #3: analytics effect with correct dependency ─────────────────
  // The original had [] dep array but used agentName — stale closure.
  // Removed the useless interval entirely; a single log on name change is enough.
  useEffect(() => {
    if (agentName) console.log(`[Analytics] Draft name updated: "${agentName}"`)
  }, [agentName])

  // ── Persist helpers ───────────────────────────────────────────────────────
  const persist = (agents: SavedAgent[]) => {
    setSavedAgents(agents)
    localStorage.setItem('savedAgents', JSON.stringify(agents))
  }

  // ── Drag-and-drop reorder (for selected chips) ────────────────────────────
  const makeDragHandlers = (list: string[], setter: (l: string[]) => void) => ({
    onDragStart: (_e: React.DragEvent, id: string) => { dragItem.current = id },
    onDragOver:  (_e: React.DragEvent, _id: string) => {},
    onDrop: (_e: React.DragEvent, targetId: string) => {
      if (!dragItem.current || dragItem.current === targetId) return
      const next = [...list]
      const from = next.indexOf(dragItem.current)
      const to   = next.indexOf(targetId)
      next.splice(from, 1)
      next.splice(to, 0, dragItem.current)
      setter(next)
      dragItem.current = null
    },
  })

  const skillDrag = makeDragHandlers(selectedSkills, setSelectedSkills)
  const layerDrag = makeDragHandlers(selectedLayers, setSelectedLayers)

  // ── Bug fix #4: handleLayerSelect no longer mutates state directly ────────
  // Also NO longer calls fetchAPI() on selection
  const toggleSkill = (id: string) =>
    setSelectedSkills(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  const toggleLayer = (id: string) =>
    setSelectedLayers(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  // ── Save ──────────────────────────────────────────────────────────────────
  const handleSave = () => {
    if (!agentName.trim()) return
    const agent: SavedAgent = {
      // Bug fix #5: stable ID instead of array index as key
      id: crypto.randomUUID(),
      name: agentName.trim(),
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }
    persist([...savedAgents, agent])
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 2000)
    setAgentName('')
  }

  const handleDelete = (id: string) => persist(savedAgents.filter(a => a.id !== id))
  const handleClearAll = () => { if (confirm('Clear all saved agents?')) persist([]) }

  const handleLoad = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId)
    setSelectedSkills([...agent.skillIds])
    setSelectedLayers([...agent.layerIds])
    setSelectedProvider(agent.provider)
    setAgentName(agent.name)
  }

  // ── Derived display data ──────────────────────────────────────────────────
  const profile   = data?.agentProfiles.find(p => p.id === selectedProfile)
  const provider  = PROVIDER_INFO[selectedProvider]
  const isReady   = !!profile && selectedSkills.length > 0

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header__brand">
          <span className="header__icon">
            <img src="/favicon.svg" alt="Agent Builder" width="20" height="20" />
          </span>
          <div>
            <h1 className="header__title">Agent Builder</h1>
            <p className="header__sub">Compose your AI agent's identity and capabilities</p>
          </div>
        </div>

        <div className="header__actions">
          <button className="btn btn--ghost btn--sm" onClick={fetchAPI} disabled={loading}>
            {loading ? <span className="spinner" /> : null}
            {loading ? 'Loading…' : 'Reload data'}
          </button>
          <button className="cv-trigger" onClick={() => setCvOpen(true)}>
            <span className="cv-trigger__dot" />
            View CV
          </button>
        </div>
      </header>

      {/* CV modal — rendered outside <main> so it sits above everything */}
      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />

      <main className="main">
        {error && (
          <div className="banner banner--error">
            <strong>Error:</strong> {error}
            <button className="btn btn--ghost btn--sm" onClick={fetchAPI}>Retry</button>
          </div>
        )}

        {loading && !data && (
          <div className="skeleton-grid">
            {[1,2,3].map(i => <div key={i} className="skeleton" style={{ animationDelay: `${i*0.15}s` }} />)}
          </div>
        )}

        {data && (
          <div className="workspace">
            {/* ── Left: Palette ── */}
            <aside className="palette">
              <h2 className="panel-title">1. Choose a Profile</h2>
              <div className="profile-grid">
                {data.agentProfiles.map(p => (
                  <button
                    key={p.id}
                    className={`profile-card ${selectedProfile === p.id ? 'profile-card--active' : ''}`}
                    onClick={() => setSelectedProfile(p.id)}
                    title={p.description}
                  >
                    <span className="profile-card__name">{p.name}</span>
                    {selectedProfile === p.id && <span className="profile-card__check"><CheckIcon /></span>}
                  </button>
                ))}
              </div>

              <h2 className="panel-title" style={{ marginTop: '1.5rem' }}>2. Add Skills & Layers</h2>
              <p className="panel-hint">Click to add · Drag to reorder in preview</p>

              <div className="tabs">
                <button className={`tab ${activeTab === 'skills' ? 'tab--active' : ''}`} onClick={() => setActiveTab('skills')}>
                  Skills <span className="tab__badge">{selectedSkills.length}</span>
                </button>
                <button className={`tab ${activeTab === 'layers' ? 'tab--active' : ''}`} onClick={() => setActiveTab('layers')}>
                  Layers <span className="tab__badge">{selectedLayers.length}</span>
                </button>
              </div>

              <div className="palette-list">
                {activeTab === 'skills' && data.skills.map(s => (
                  <PaletteCard
                    key={s.id} id={s.id} name={s.name} meta={s.category}
                    color={SKILL_COLORS[s.category] ?? '#64748b'}
                    description={s.description}
                    selected={selectedSkills.includes(s.id)}
                    onToggle={toggleSkill}
                  />
                ))}
                {activeTab === 'layers' && data.layers.map(l => (
                  <PaletteCard
                    key={l.id} id={l.id} name={l.name} meta={l.type}
                    color={LAYER_COLORS[l.type] ?? '#64748b'}
                    description={l.description}
                    selected={selectedLayers.includes(l.id)}
                    onToggle={toggleLayer}
                  />
                ))}
              </div>

              <h2 className="panel-title" style={{ marginTop: '1.5rem' }}>3. AI Provider</h2>
              <div className="provider-grid">
                {Object.entries(PROVIDER_INFO).map(([name, info]) => (
                  <button
                    key={name}
                    className={`provider-btn ${selectedProvider === name ? 'provider-btn--active' : ''}`}
                    style={{ '--p-color': info.color } as React.CSSProperties}
                    onClick={() => setSelectedProvider(prev => prev === name ? '' : name)}
                  >
                    <span>{info.emoji}</span>
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </aside>

            {/* ── Right: Preview canvas ── */}
            <section className="canvas">
              <div className="canvas__inner">
                <div className="canvas__header">
                  <h2 className="panel-title">Agent Preview</h2>
                  {isReady && <span className="badge badge--ready">Ready to save</span>}
                </div>

                {/* Profile block */}
                <div className="preview-block">
                  <span className="preview-block__label">Profile</span>
                  {profile ? (
                    <div className="preview-profile">
                      <strong>{profile.name}</strong>
                      <p>{profile.description}</p>
                    </div>
                  ) : (
                    <p className="empty-hint">No profile selected</p>
                  )}
                </div>

                {/* Skills block */}
                <div className="preview-block">
                  <span className="preview-block__label">Skills</span>
                  {selectedSkills.length > 0 ? (
                    <div className="chip-list">
                      {selectedSkills.map(id => {
                        const skill = data.skills.find(s => s.id === id)!
                        return (
                          <DraggableChip
                            key={id} id={id}
                            label={skill.name} sublabel={skill.category}
                            color={SKILL_COLORS[skill.category] ?? '#64748b'}
                            onRemove={id => setSelectedSkills(prev => prev.filter(x => x !== id))}
                            {...skillDrag}
                          />
                        )
                      })}
                    </div>
                  ) : (
                    <p className="empty-hint">← Click skills to add them</p>
                  )}
                </div>

                {/* Layers block */}
                <div className="preview-block">
                  <span className="preview-block__label">Layers</span>
                  {selectedLayers.length > 0 ? (
                    <div className="chip-list">
                      {selectedLayers.map(id => {
                        const layer = data.layers.find(l => l.id === id)!
                        return (
                          <DraggableChip
                            key={id} id={id}
                            label={layer.name} sublabel={layer.type}
                            color={LAYER_COLORS[layer.type] ?? '#64748b'}
                            onRemove={id => setSelectedLayers(prev => prev.filter(x => x !== id))}
                            {...layerDrag}
                          />
                        )
                      })}
                    </div>
                  ) : (
                    <p className="empty-hint">← Click layers to add them</p>
                  )}
                </div>

                {/* Provider block */}
                <div className="preview-block">
                  <span className="preview-block__label">Provider</span>
                  {provider ? (
                    <span className="provider-badge" style={{ '--p-color': provider.color } as React.CSSProperties}>
                      {provider.emoji} {selectedProvider}
                    </span>
                  ) : (
                    <p className="empty-hint">No provider selected</p>
                  )}
                </div>

                {/* Save row */}
                <div className="save-row">
                  <input
                    className="input"
                    type="text"
                    placeholder="Name your agent…"
                    value={agentName}
                    onChange={e => setAgentName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSave()}
                    maxLength={48}
                  />
                  <button
                    className={`btn btn--primary ${saveSuccess ? 'btn--success' : ''}`}
                    onClick={handleSave}
                    disabled={!agentName.trim()}
                  >
                    {saveSuccess ? <><CheckIcon /> Saved!</> : <><PlusIcon /> Save Agent</>}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ── Saved agents ── */}
        {savedAgents.length > 0 && (
          <section className="saved-section">
            <div className="saved-section__header">
              <h2 className="panel-title" style={{ margin: 0 }}>Saved Agents</h2>
              <button className="btn btn--danger btn--sm" onClick={handleClearAll}>Clear all</button>
            </div>
            <div className="saved-grid">
              {savedAgents.map(agent => {
                const prov = PROVIDER_INFO[agent.provider]
                return (
                  <div key={agent.id} className="saved-card">
                    <div className="saved-card__top">
                      <span className="saved-card__name">{agent.name}</span>
                      {prov && (
                        <span className="provider-badge provider-badge--sm" style={{ '--p-color': prov.color } as React.CSSProperties}>
                          {prov.emoji} {agent.provider}
                        </span>
                      )}
                    </div>
                    <p className="saved-card__profile">
                      {data?.agentProfiles.find(p => p.id === agent.profileId)?.name ?? '—'}
                    </p>
                    <div className="saved-card__counts">
                      <span>{agent.skillIds.length} skill{agent.skillIds.length !== 1 ? 's' : ''}</span>
                      <span>·</span>
                      <span>{agent.layerIds.length} layer{agent.layerIds.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="saved-card__actions">
                      <button className="btn btn--ghost btn--sm" onClick={() => handleLoad(agent)}>
                        <LoadIcon /> Load
                      </button>
                      <button className="btn btn--danger btn--sm" onClick={() => handleDelete(agent.id)}>
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App