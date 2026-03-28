import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  useDraggable,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

// ─── Types ────────────────────────────────────────────────────────────
interface AgentProfile {
  id: string
  name: string
  description: string
}

interface Skill {
  id: string
  name: string
  category: string
  description: string
}

interface Layer {
  id: string
  name: string
  type: string
  description: string
}

interface AgentData {
  agentProfiles: AgentProfile[]
  skills: Skill[]
  layers: Layer[]
}

interface SavedAgent {
  id: string
  name: string
  profileId: string
  skillIds: string[]
  layerIds: string[]
  provider: string
  savedAt: number
}

type DragSource = 'skill-palette' | 'layer-palette' | 'skill-canvas' | 'layer-canvas'

interface ActiveDrag {
  id: string
  source: DragSource
  item: Skill | Layer
}

// ─── Emoji maps ───────────────────────────────────────────────────────
const PROFILE_ICONS: Record<string, string> = {
  profile_1: '🎧', profile_2: '💻', profile_3: '📊',
  profile_4: '✍️', profile_5: '💼', profile_6: '💰',
  profile_7: '👥', profile_8: '⚙️', profile_9: '⚖️', profile_10: '🎨',
}

const SKILL_ICONS: Record<string, string> = {
  sk_search: '🔍', sk_code: '⚡', sk_db: '🗄️', sk_email: '📧',
  sk_calendar: '📅', sk_pdf_parse: '📄', sk_image_gen: '🖼️',
  sk_data_analysis: '📈', sk_translate: '🌐', sk_web_scrape: '🕷️',
  sk_git: '🔀', sk_social: '📱',
}

const LAYER_ICONS: Record<string, string> = {
  ly_cot: '🧠', ly_reflexion: '🔄', ly_sarcasm: '😏', ly_pirate: '🏴‍☠️',
  ly_memory: '💾', ly_empathetic: '❤️', ly_fact_checker: '✅',
  ly_concise: '🎯', ly_multi_agent: '🤝', ly_code_optimizer: '⚡',
  ly_shakespeare: '📜', ly_markdown: '📝',
}

const PROVIDERS = [
  { id: 'gemini', label: 'Gemini', icon: '✨' },
  { id: 'chatgpt', label: 'ChatGPT', icon: '🤖' },
  { id: 'claude', label: 'Claude', icon: '🌟' },
  { id: 'deepseek', label: 'DeepSeek', icon: '🔬' },
  { id: 'kimi', label: 'Kimi', icon: '🚀' },
]

// ─── Utility ──────────────────────────────────────────────────────────
function nanoid(): string {
  return Math.random().toString(36).slice(2, 11)
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return m > 0 ? `${m}m ${sec}s` : `${sec}s`
}

// ─── DraggableSourceItem ──────────────────────────────────────────────
function DraggableSourceItem({
  id,
  icon,
  name,
  meta,
  categoryClass,
  disabled,
  tooltip,
}: {
  id: string
  icon: string
  name: string
  meta: string
  categoryClass: string
  disabled?: boolean
  tooltip?: string
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    disabled,
  })

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={`source-item ${categoryClass} ${disabled ? 'disabled' : ''}`}
      style={{ opacity: isDragging ? 0.3 : 1 }}
      data-tooltip={tooltip}
    >
      <div className="source-icon">{icon}</div>
      <div className="source-info">
        <div className="source-name">{name}</div>
        <div className="source-meta">{meta}</div>
      </div>
      <span className="drag-handle">⋮⋮</span>
    </div>
  )
}

// ─── SortableDroppedItem ──────────────────────────────────────────────
function SortableDroppedItem({
  id,
  icon,
  name,
  description,
  onRemove,
}: {
  id: string
  icon: string
  name: string
  description: string
  onRemove: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="dropped-item">
      <span {...attributes} {...listeners} className="drag-handle" style={{ opacity: 0.5, cursor: 'grab' }}>⋮⋮</span>
      <div className="source-icon" style={{ fontSize: 14 }}>{icon}</div>
      <div className="dropped-item-info">
        <div className="dropped-item-name">{name}</div>
        <div className="dropped-item-desc">{description}</div>
      </div>
      <button className="remove-btn" onClick={onRemove} title="Remove">✕</button>
    </div>
  )
}

// ─── DroppableZone ────────────────────────────────────────────────────
function DroppableZone({
  id,
  children,
  isEmpty,
  emptyLabel,
}: {
  id: string
  children: React.ReactNode
  isEmpty: boolean
  emptyLabel: string
}) {
  const { setNodeRef, isOver } = useDroppable({ id })
  return (
    <div ref={setNodeRef} className={`drop-zone ${isOver ? 'over' : ''}`}>
      {isEmpty ? (
        <div className="drop-zone-empty">
          <span>⬇</span> {emptyLabel}
        </div>
      ) : children}
    </div>
  )
}

// ─── Overlay Card ─────────────────────────────────────────────────────
function DragOverlayCard({ icon, name, meta }: { icon: string; name: string; meta: string }) {
  return (
    <div className="source-item drag-overlay-item" style={{ width: 260 }}>
      <div className="source-icon">{icon}</div>
      <div className="source-info">
        <div className="source-name">{name}</div>
        <div className="source-meta">{meta}</div>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Agent builder state
  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [agentName, setAgentName] = useState('')

  // Saved agents
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])

  // Session timer
  const [sessionTime, setSessionTime] = useState(0)

  // Search / filter state
  const [skillSearch, setSkillSearch] = useState('')
  const [layerSearch, setLayerSearch] = useState('')
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>('all')
  const [layerTypeFilter, setLayerTypeFilter] = useState<string>('all')

  // DnD
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null)

  // ── FIX #1: session timer — intentionally simple, no stale closure issues ──
  useEffect(() => {
    const interval = setInterval(() => setSessionTime(prev => prev + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  // ── FIX #2: load saved agents once on mount ──
  useEffect(() => {
    const saved = localStorage.getItem('savedAgents')
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved))
      } catch {
        console.error('Failed to parse saved agents')
      }
    }
  }, [])

  // ── FIX #3: analytics heartbeat — include agentName in deps to avoid stale closure ──
  const agentNameRef = useRef(agentName)
  agentNameRef.current = agentName

  useEffect(() => {
    const interval = setInterval(() => {
      const name = agentNameRef.current
      console.log(
        `[Analytics Heartbeat] Working on agent: "${name || '(unnamed draft)'}"`,
      )
    }, 8000)
    return () => clearInterval(interval)
  }, []) // agentNameRef is stable; reading .current inside is correct

  // ── Fetch (no random delay — that was a performance anti-pattern for prod) ──
  const fetchAPI = useCallback(async () => {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/data.json')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [loading])

  // Fetch on mount once
  useEffect(() => {
    fetchAPI()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── DnD sensors ──
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  )

  // ── Filtered lists ──
  const filteredSkills = useMemo(() => {
    if (!data) return []
    return data.skills.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(skillSearch.toLowerCase())
      const matchesCategory = skillCategoryFilter === 'all' || s.category === skillCategoryFilter
      return matchesSearch && matchesCategory
    })
  }, [data, skillSearch, skillCategoryFilter])

  const filteredLayers = useMemo(() => {
    if (!data) return []
    return data.layers.filter(l => {
      const matchesSearch = l.name.toLowerCase().includes(layerSearch.toLowerCase())
      const matchesType = layerTypeFilter === 'all' || l.type === layerTypeFilter
      return matchesSearch && matchesType
    })
  }, [data, layerSearch, layerTypeFilter])

  const skillCategories = useMemo(() => {
    if (!data) return []
    return [...new Set(data.skills.map(s => s.category))]
  }, [data])

  const layerTypes = useMemo(() => {
    if (!data) return []
    return [...new Set(data.layers.map(l => l.type))]
  }, [data])

  // ── Helpers ──
  const getSkill = useCallback((id: string) => data?.skills.find(s => s.id === id), [data])
  const getLayer = useCallback((id: string) => data?.layers.find(l => l.id === id), [data])
  const getProfile = useCallback((id: string) => data?.agentProfiles.find(p => p.id === id), [data])

  // ── Save / Load / Delete ──
  const persistAgents = useCallback((agents: SavedAgent[]) => {
    setSavedAgents(agents)
    localStorage.setItem('savedAgents', JSON.stringify(agents))
  }, [])

  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      alert('Please enter a name for your agent.')
      return
    }
    const newAgent: SavedAgent = {
      id: nanoid(),
      name: agentName.trim(),
      profileId: selectedProfile,
      skillIds: [...selectedSkills],
      layerIds: [...selectedLayers],
      provider: selectedProvider,
      savedAt: Date.now(),
    }
    persistAgents([...savedAgents, newAgent])
    setAgentName('')
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, savedAgents, persistAgents])

  const handleLoadAgent = useCallback((agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers(agent.layerIds || [])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }, [])

  const handleDeleteAgent = useCallback((id: string) => {
    persistAgents(savedAgents.filter(a => a.id !== id))
  }, [savedAgents, persistAgents])

  const handleClearAll = useCallback(() => {
    if (confirm('Clear all saved agents?')) {
      persistAgents([])
    }
  }, [persistAgents])

  // ── DnD handlers ──
  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { id } = event.active
    const idStr = String(id)

    if (!data) return

    const skill = data.skills.find(s => s.id === idStr)
    if (skill) {
      const source = selectedSkills.includes(idStr) ? 'skill-canvas' : 'skill-palette'
      setActiveDrag({ id: idStr, source, item: skill })
      return
    }

    const layer = data.layers.find(l => l.id === idStr)
    if (layer) {
      const source = selectedLayers.includes(idStr) ? 'layer-canvas' : 'layer-palette'
      setActiveDrag({ id: idStr, source, item: layer })
    }
  }, [data, selectedSkills, selectedLayers])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveDrag(null)

    if (!over || !activeDrag) return

    const activeId = String(active.id)
    const overId = String(over.id)

    const isSkill = data?.skills.some(s => s.id === activeId)
    const isLayer = data?.layers.some(l => l.id === activeId)

    // ── Drop on skill-canvas zone (from palette) ──
    if (overId === 'drop-skills' && isSkill && !selectedSkills.includes(activeId)) {
      // ── FIX #4: no mutation — create new array ──
      setSelectedSkills(prev => [...prev, activeId])
      return
    }

    // ── Drop on layer-canvas zone (from palette) ──
    if (overId === 'drop-layers' && isLayer && !selectedLayers.includes(activeId)) {
      setSelectedLayers(prev => [...prev, activeId])
      return
    }

    // ── Reorder within skill-canvas ──
    if (isSkill && selectedSkills.includes(activeId) && selectedSkills.includes(overId)) {
      setSelectedSkills(prev => {
        const oldIdx = prev.indexOf(activeId)
        const newIdx = prev.indexOf(overId)
        return arrayMove(prev, oldIdx, newIdx)
      })
      return
    }

    // ── Reorder within layer-canvas ──
    if (isLayer && selectedLayers.includes(activeId) && selectedLayers.includes(overId)) {
      setSelectedLayers(prev => {
        const oldIdx = prev.indexOf(activeId)
        const newIdx = prev.indexOf(overId)
        return arrayMove(prev, oldIdx, newIdx)
      })
    }
  }, [activeDrag, data, selectedSkills, selectedLayers])

  // ─── Render ───────────────────────────────────────────────────────
  const [showCV, setShowCV] = useState(false)
  const currentProfile = getProfile(selectedProfile)
  const hasConfiguration = selectedProfile || selectedSkills.length > 0 || selectedLayers.length > 0 || selectedProvider

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="app">
        {/* ── Header ── */}
        <header className="header">
          <div className="header-brand">
            <div className="header-logo">🤖</div>
            <div>
              <div className="header-title">Agent Builder</div>
              <div className="header-subtitle">Drag & drop to compose your AI</div>
            </div>
          </div>
          <div className="header-right">
            <div className="session-badge">
              <div className="session-dot" />
              {formatTime(sessionTime)}
            </div>
            <button
              className="btn btn-ghost"
              onClick={fetchAPI}
              disabled={loading}
            >
              {loading ? '⟳ Loading…' : '⟳ Reload Data'}
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setShowCV(true)}
            >
              👤 Meet the Dev
            </button>
          </div>
        </header>

        {/* ── CV Modal ── */}
        {showCV && (
          <div
            className="cv-modal-overlay"
            onClick={e => { if (e.target === e.currentTarget) setShowCV(false) }}
          >
            <div className="cv-modal">
              <button className="cv-modal-close" onClick={() => setShowCV(false)}>✕</button>

              {/* Hero */}
              <div className="cv-hero">
                <div className="cv-avatar">T</div>
                <div className="cv-hero-info">
                  <h1 className="cv-name">Touhidul Islam Saad</h1>
                  <p className="cv-title">AI Engineer & Full-Stack Developer · AI-Orchestrated Developer</p>
                  <div className="cv-contacts">
                    <a href="mailto:pro.saaad@gmail.com" className="cv-contact-pill">✉ pro.saaad@gmail.com</a>
                    <a href="https://linkedin.com/in/saadsaadsaad/" target="_blank" rel="noreferrer" className="cv-contact-pill">in LinkedIn</a>
                    <a href="https://wa.me/+8801828327033" target="_blank" rel="noreferrer" className="cv-contact-pill">📱 WhatsApp</a>
                    <span className="cv-contact-pill">📍 Dhaka, BD</span>
                  </div>
                </div>
                <a href="/SAAD.pdf" target="_blank" rel="noreferrer" className="btn btn-primary cv-dl-btn">
                  ⬇ Download CV
                </a>
              </div>

              {/* Summary */}
              <div className="cv-section">
                <div className="cv-section-title">Professional Summary</div>
                <p className="cv-summary">
                  AI Engineer and Full-Stack Developer specializing in production-grade Generative AI systems and real-time voice architectures. Currently architecting <strong>sub-500ms latency</strong> medical voice assistants using OpenAI Realtime API at <a href="https://spoc.ai" target="_blank" rel="noreferrer">spoc.ai</a>. Practitioner of <strong>AI-Orchestrated Development</strong> — leveraging frontier models as intelligent co-engineers to accelerate delivery, elevate code quality, and solve complex architectural problems at speed.
                </p>
              </div>

              <div className="cv-two-col">
                {/* Experience */}
                <div>
                  <div className="cv-section">
                    <div className="cv-section-title">Experience</div>
                    <div className="cv-exp-item">
                      <div className="cv-exp-header">
                        <div>
                          <div className="cv-exp-role">Lead AI Engineer & Full-Stack Dev</div>
                          <div className="cv-exp-company"><a href="https://beri.com.bd" target="_blank" rel="noreferrer">BERI</a> · <a href="https://spoc.ai" target="_blank" rel="noreferrer">spoc.ai</a></div>
                        </div>
                        <div className="cv-exp-date">Feb 2025 – Present</div>
                      </div>
                      <ul className="cv-bullets">
                        <li>Sub-500ms voice assistant via OpenAI Realtime API + WebSocket + custom VAD tuning</li>
                        <li>Autonomous clinical workflows using GPT-4o Function Calling with strict JSON schema typing</li>
                        <li>10GB+ Node.js Stream pipeline, 3-layer validation across 100k+ records</li>
                        <li>Express.js + BullMQ + Redis + ZeptoMail at 99.9% delivery rate</li>
                      </ul>
                    </div>
                    <div className="cv-exp-item">
                      <div className="cv-exp-header">
                        <div>
                          <div className="cv-exp-role">Research Collaborator (Deep Learning)</div>
                          <div className="cv-exp-company"><a href="https://elitelab.ai" target="_blank" rel="noreferrer">ELITE Research Lab</a></div>
                        </div>
                        <div className="cv-exp-date">July 2025 – Present</div>
                      </div>
                      <ul className="cv-bullets">
                        <li><strong>MSHA-YOLO11n-seg</strong>: 86.7% mAP50, 85.7% recall — 4.9% over baseline</li>
                        <li>32× fewer params than Mask2Former, 18× faster inference (42.8 vs 2.3 FPS)</li>
                        <li>Grad-CAM saliency pipelines for 24-class underwater debris detection</li>
                      </ul>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="cv-section">
                    <div className="cv-section-title">Education</div>
                    <div className="cv-exp-item">
                      <div className="cv-exp-header">
                        <div>
                          <div className="cv-exp-role">B.Sc. Computer Science & Engineering</div>
                          <div className="cv-exp-company"><a href="https://aiub.edu" target="_blank" rel="noreferrer">American International University-Bangladesh</a></div>
                        </div>
                        <div className="cv-exp-date">2022 – 2025</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills + Achievements */}
                <div>
                  <div className="cv-section">
                    <div className="cv-section-title">Technical Expertise</div>
                    <div className="cv-skills-grid">
                      {[
                        { label: 'Languages', value: 'JS · TS · Python · SQL · C++' },
                        { label: 'Frontend', value: 'React · Next.js · Redux · Tailwind · Framer Motion' },
                        { label: 'Backend', value: 'Node.js · Express · NestJS · GraphQL · Streams' },
                        { label: 'AI & ML', value: 'OpenAI Realtime · YOLO v11 · CV · Grad-CAM' },
                        { label: 'AI Dev', value: 'Claude · Antigravity · DeepSeek · Qwen · GPT · Gemini' },
                        { label: 'Databases', value: 'MySQL · PostgreSQL · MongoDB · Redis' },
                        { label: 'DevOps', value: 'Docker · AWS S3 · BullMQ · Git' },
                        { label: 'Integrations', value: 'Zoho CRM · Socket.IO · Azure TTS · ZeptoMail' },
                      ].map(s => (
                        <div key={s.label} className="cv-skill-row">
                          <span className="cv-skill-label">{s.label}</span>
                          <span className="cv-skill-value">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="cv-section">
                    <div className="cv-section-title">Key Achievements</div>
                    <ul className="cv-bullets">
                      <li>Processed <strong>100k+ records</strong> via stream pipelines with zero data loss</li>
                      <li>Reduced DB memory overhead by <strong>60%</strong> via batch processing + MySQL indexing</li>
                      <li><strong>99.9% email delivery</strong> rate across high-volume campaigns</li>
                      <li>Delivers features <strong>3–5× faster</strong> via multi-model AI orchestration</li>
                    </ul>
                  </div>

                  <div className="cv-section">
                    <div className="cv-section-title">Languages</div>
                    <div className="cv-lang-pills">
                      <span className="cv-lang-pill">🇬🇧 English — Fluent</span>
                      <span className="cv-lang-pill">🇧🇩 Bangla — Native</span>
                      <span className="cv-lang-pill">🇫🇷 French — Intermediate</span>
                    </div>
                  </div>

                  <div className="cv-section">
                    <div className="cv-availability">🕗 Available for interviews: After 8:00 PM (UTC+6) Sun–Thu · After 4:30 PM Fri–Sat</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Main Grid ── */}
        <div className="main-content">
          {/* ── Left Palette: Skills + Layers ── */}
          <aside className="panel">
            <div className="panel-header">
              <span className="panel-title">Components</span>
            </div>

            {error && (
              <div className="error-banner">⚠ {error}</div>
            )}

            {loading && (
              <>
                {[1,2,3,4,5,6].map(i => <div key={i} className="loading-shimmer" style={{ marginBottom: 6 }} />)}
              </>
            )}

            {!loading && data && (
              <>
                {/* ── Skills ── */}
                <div className="panel-header" style={{ marginBottom: 8, marginTop: 4 }}>
                  <span className="panel-title">Skills</span>
                  <span className="badge badge-information">{filteredSkills.length}</span>
                </div>
                <div className="search-wrap">
                  <span className="search-icon" style={{ fontSize: 12 }}>🔍</span>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search skills…"
                    value={skillSearch}
                    onChange={e => setSkillSearch(e.target.value)}
                  />
                </div>
                <div className="filter-row">
                  <button
                    className={`filter-chip ${skillCategoryFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setSkillCategoryFilter('all')}
                  >All</button>
                  {skillCategories.map(cat => (
                    <button
                      key={cat}
                      className={`filter-chip ${skillCategoryFilter === cat ? 'active' : ''}`}
                      onClick={() => setSkillCategoryFilter(cat)}
                    >{cat}</button>
                  ))}
                </div>
                <div className="section-label">Drag to canvas</div>
                <div className="source-grid">
                  {filteredSkills.map(skill => (
                    <DraggableSourceItem
                      key={skill.id}
                      id={skill.id}
                      icon={SKILL_ICONS[skill.id] || '🔧'}
                      name={skill.name}
                      meta={skill.category}
                      categoryClass={`category-${skill.category}`}
                      disabled={selectedSkills.includes(skill.id)}
                      tooltip={skill.description}
                    />
                  ))}
                </div>

                {/* ── Layers ── */}
                <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
                  <div className="panel-header" style={{ marginBottom: 8 }}>
                    <span className="panel-title">Layers</span>
                    <span className="badge badge-reasoning">{filteredLayers.length}</span>
                  </div>
                  <div className="search-wrap">
                    <span className="search-icon" style={{ fontSize: 12 }}>🔍</span>
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Search layers…"
                      value={layerSearch}
                      onChange={e => setLayerSearch(e.target.value)}
                    />
                  </div>
                  <div className="filter-row">
                    <button
                      className={`filter-chip ${layerTypeFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setLayerTypeFilter('all')}
                    >All</button>
                    {layerTypes.map(type => (
                      <button
                        key={type}
                        className={`filter-chip ${layerTypeFilter === type ? 'active' : ''}`}
                        onClick={() => setLayerTypeFilter(type)}
                      >{type}</button>
                    ))}
                  </div>
                  <div className="section-label">Drag to canvas</div>
                  <div className="source-grid">
                    {filteredLayers.map(layer => (
                      <DraggableSourceItem
                        key={layer.id}
                        id={layer.id}
                        icon={LAYER_ICONS[layer.id] || '🧩'}
                        name={layer.name}
                        meta={layer.type}
                        categoryClass={`type-${layer.type}`}
                        disabled={selectedLayers.includes(layer.id)}
                        tooltip={layer.description}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {!loading && !data && !error && (
              <div className="empty-canvas">
                <div className="empty-canvas-icon">📭</div>
                <p>No data loaded</p>
              </div>
            )}
          </aside>

          {/* ── Center Canvas ── */}
          <section className="canvas-panel">
            <div className="canvas-inner">
              {/* Profile */}
              <div className="canvas-section">
                <div className="section-label">Base Profile</div>
                {loading ? (
                  <div className="loading-shimmer" style={{ height: 80 }} />
                ) : data ? (
                  <div className="profile-selector">
                    {data.agentProfiles.map(p => (
                      <div
                        key={p.id}
                        className={`profile-card ${selectedProfile === p.id ? 'selected' : ''}`}
                        onClick={() => setSelectedProfile(prev => prev === p.id ? '' : p.id)}
                        data-tooltip={p.description}
                      >
                        <div className="profile-card-icon">{PROFILE_ICONS[p.id] || '🤖'}</div>
                        <div className="profile-card-name">{p.name}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="drop-zone-empty">Load data to see profiles</div>
                )}
              </div>

              {/* Skills Drop Zone */}
              <div className="canvas-section">
                <div className="section-label">Active Skills</div>
                <SortableContext items={selectedSkills} strategy={verticalListSortingStrategy}>
                  <DroppableZone
                    id="drop-skills"
                    isEmpty={selectedSkills.length === 0}
                    emptyLabel="Drop skills here"
                  >
                    {selectedSkills.map(id => {
                      const skill = getSkill(id)
                      if (!skill) return null
                      return (
                        <SortableDroppedItem
                          key={id}
                          id={id}
                          icon={SKILL_ICONS[id] || '🔧'}
                          name={skill.name}
                          description={skill.description}
                          onRemove={() => setSelectedSkills(prev => prev.filter(s => s !== id))}
                        />
                      )
                    })}
                  </DroppableZone>
                </SortableContext>
              </div>

              {/* Layers Drop Zone */}
              <div className="canvas-section">
                <div className="section-label">Personality & Reasoning Layers</div>
                <SortableContext items={selectedLayers} strategy={verticalListSortingStrategy}>
                  <DroppableZone
                    id="drop-layers"
                    isEmpty={selectedLayers.length === 0}
                    emptyLabel="Drop layers here"
                  >
                    {selectedLayers.map(id => {
                      const layer = getLayer(id)
                      if (!layer) return null
                      return (
                        <SortableDroppedItem
                          key={id}
                          id={id}
                          icon={LAYER_ICONS[id] || '🧩'}
                          name={layer.name}
                          description={layer.description}
                          onRemove={() => setSelectedLayers(prev => prev.filter(l => l !== id))}
                        />
                      )
                    })}
                  </DroppableZone>
                </SortableContext>
              </div>

              {/* Provider */}
              <div className="canvas-section">
                <div className="section-label">AI Provider</div>
                <div className="provider-pills">
                  {PROVIDERS.map(p => (
                    <button
                      key={p.id}
                      className={`provider-pill ${selectedProvider === p.id ? 'selected' : ''}`}
                      onClick={() => setSelectedProvider(prev => prev === p.id ? '' : p.id)}
                    >
                      <span>{p.icon}</span>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reset */}
              {hasConfiguration && (
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
                  onClick={() => {
                    setSelectedProfile('')
                    setSelectedSkills([])
                    setSelectedLayers([])
                    setSelectedProvider('')
                    setAgentName('')
                  }}
                >
                  ✕ Clear canvas
                </button>
              )}
            </div>
          </section>

          {/* ── Right Preview + Save ── */}
          <div className="preview-panel">
            <div className="preview-top">
              <div className="panel-header">
                <span className="panel-title">Preview</span>
              </div>

              {!hasConfiguration && !agentName ? (
                <div className="empty-canvas">
                  <div className="empty-canvas-icon">🤖</div>
                  <h3>Your agent will appear here</h3>
                  <p>Select a profile, drag some skills and layers to build your AI agent.</p>
                </div>
              ) : (
                <div className="preview-card">
                  <div className="preview-card-header">
                    <div className="agent-avatar">
                      {currentProfile ? PROFILE_ICONS[currentProfile.id] || '🤖' : '🤖'}
                    </div>
                    <div className="agent-name-display">
                      {agentName || <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: 15 }}>Unnamed agent</span>}
                    </div>
                    {currentProfile && (
                      <div className="agent-profile-badge">
                        {currentProfile.name}
                      </div>
                    )}
                  </div>

                  <div className="preview-card-body">
                    {currentProfile && (
                      <div className="preview-row">
                        <div className="preview-label">Role</div>
                        <div className="preview-value">{currentProfile.description}</div>
                      </div>
                    )}

                    {selectedProvider && (
                      <div className="preview-row">
                        <div className="preview-label">Engine</div>
                        <div className="preview-value">
                          {PROVIDERS.find(p => p.id === selectedProvider)?.icon} {PROVIDERS.find(p => p.id === selectedProvider)?.label}
                        </div>
                      </div>
                    )}

                    {selectedSkills.length > 0 && (
                      <div className="preview-row">
                        <div className="preview-label">Skills</div>
                        <div className="preview-tags">
                          {selectedSkills.map(id => {
                            const s = getSkill(id)
                            return s ? (
                              <span key={id} className="mini-tag">
                                {SKILL_ICONS[id]} {s.name}
                              </span>
                            ) : null
                          })}
                        </div>
                      </div>
                    )}

                    {selectedLayers.length > 0 && (
                      <div className="preview-row">
                        <div className="preview-label">Layers</div>
                        <div className="preview-tags">
                          {selectedLayers.map(id => {
                            const l = getLayer(id)
                            return l ? (
                              <span key={id} className="mini-tag">
                                {LAYER_ICONS[id]} {l.name}
                              </span>
                            ) : null
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Save */}
            <div className="save-section">
              <div className="section-label" style={{ marginBottom: 10 }}>Save Agent</div>
              <input
                type="text"
                className="agent-name-input"
                placeholder="Name your agent…"
                value={agentName}
                onChange={e => setAgentName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSaveAgent()}
              />
              <button
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={handleSaveAgent}
                disabled={!agentName.trim()}
              >
                💾 Save Agent
              </button>
            </div>
          </div>

          {/* ── Saved Agents Row ── */}
          {savedAgents.length > 0 && (
            <section className="saved-section">
              <div className="flex items-center justify-between mb-3">
                <div className="panel-title">Saved Agents ({savedAgents.length})</div>
                <button className="btn btn-danger btn-sm" onClick={handleClearAll}>
                  🗑 Clear All
                </button>
              </div>
              <div className="saved-grid">
                {/* ── FIX #5: use stable unique id as key, not array index ── */}
                {savedAgents.map(agent => (
                  <div key={agent.id} className="saved-card">
                    <div className="saved-card-name">
                      {currentProfile && agent.profileId ? PROFILE_ICONS[agent.profileId] : '🤖'} {agent.name}
                    </div>
                    <div className="saved-card-meta">
                      <div className="saved-card-row">
                        <strong>Profile:</strong>
                        {getProfile(agent.profileId)?.name || 'None'}
                      </div>
                      <div className="saved-card-row">
                        <strong>Skills:</strong>
                        {agent.skillIds.length}
                        <strong style={{ marginLeft: 8 }}>Layers:</strong>
                        {agent.layerIds.length}
                      </div>
                      {agent.provider && (
                        <div className="saved-card-row">
                          <strong>Engine:</strong>
                          {PROVIDERS.find(p => p.id === agent.provider)?.label || agent.provider}
                        </div>
                      )}
                    </div>
                    <div className="saved-card-actions">
                      <button
                        className="btn btn-teal btn-sm flex-1"
                        onClick={() => handleLoadAgent(agent)}
                      >
                        ↩ Load
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteAgent(agent.id)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* ── Drag Overlay ── */}
      <DragOverlay>
        {activeDrag ? (
          <DragOverlayCard
            icon={
              'category' in activeDrag.item
                ? SKILL_ICONS[activeDrag.id] || '🔧'
                : LAYER_ICONS[activeDrag.id] || '🧩'
            }
            name={activeDrag.item.name}
            meta={
              'category' in activeDrag.item
                ? activeDrag.item.category
                : activeDrag.item.type
            }
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
