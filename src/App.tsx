/**
 * AI Agent Profile Builder — Fully Rebuilt
 *
 * BUG FIXES APPLIED:
 * ----------------------------------------------------------------------------------
 * Bug 1 — Direct State Mutation (handleLayerSelect):
 *   BEFORE: selectedLayers.push(layerId); setSelectedLayers(selectedLayers)
 *   AFTER:  setSelectedLayers(prev => [...prev, layerId])
 *   WHY: Mutating state directly breaks React's immutability contract and may
 *        not trigger re-renders, since the array reference doesn't change.
 *
 * Bug 2 — fetchAPI() called on every selection:
 *   BEFORE: fetchAPI() was called inside handleSkillSelect, handleLayerSelect,
 *           and the profile onChange. Every user interaction triggered a 1-3s
 *           re-fetch, blocking the UI unnecessarily.
 *   AFTER:  fetchAPI() is only called on mount and via the manual Reload button.
 *
 * Bug 3 — Stale Closure in Analytics useEffect:
 *   BEFORE: analyticsInterval useEffect had [] deps but read `agentName`,
 *           so it always logged the initial empty string value.
 *   AFTER:  A ref (agentNameRef) is kept in sync with agentName, and the
 *           interval reads from the ref — no stale closure.
 *
 * Bug 4 — Array Index as React Key:
 *   BEFORE: savedAgents.map((agent, index) => <div key={index}>
 *   AFTER:  SavedAgent now has a unique `id` field (crypto.randomUUID()).
 *           key={agent.id} is used instead.
 *
 * Bug 5 — Duplicate .find() Calls:
 *   BEFORE: data.agentProfiles.find(...) called twice in JSX for same profile.
 *   AFTER:  Computed via useMemo and stored in `selectedProfileData`.
 *
 * Bug 6 — sessionTime re-rendering entire App every second:
 *   BEFORE: sessionTime state lived in App, causing full tree re-render /sec.
 *   AFTER:  Extracted to <SessionTimer /> — only that component re-renders.
 * ----------------------------------------------------------------------------------
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  useDroppable,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'

import type { AgentData, SavedAgent, Skill, Layer } from './types'
import { SessionTimer } from './components/SessionTimer'
import { ResumeModal } from './components/ResumeModal'
import { DraggableCard } from './components/DraggableCard'
import { SortableCanvasItem } from './components/SortableCanvasItem'

// ─── Helpers ────────────────────────────────────────────────────────────────

const PROVIDERS = [
  { id: 'Claude',   label: 'Claude',    color: 'bg-orange-100 text-orange-700 border-orange-200',  icon: '🟠' },
  { id: 'ChatGPT',  label: 'ChatGPT',   color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: '🟢' },
  { id: 'Gemini',   label: 'Gemini',    color: 'bg-blue-100 text-blue-700 border-blue-200',        icon: '🔵' },
  { id: 'DeepSeek', label: 'DeepSeek',  color: 'bg-indigo-100 text-indigo-700 border-indigo-200',  icon: '🔷' },
  { id: 'Kimi',     label: 'Kimi',      color: 'bg-purple-100 text-purple-700 border-purple-200',  icon: '🟣' },
]

const PROFILE_ICONS: Record<string, string> = {
  profile_1: '🎧', profile_2: '💻', profile_3: '📊',
  profile_4: '✍️',  profile_5: '📈', profile_6: '💰',
  profile_7: '👥', profile_8: '⚙️',  profile_9: '⚖️',  profile_10: '🎨',
}

function getSkillBadge(category: string): { text: string; cls: string } {
  return category === 'action'
    ? { text: 'Action',      cls: 'bg-sky-100 text-sky-700' }
    : { text: 'Information', cls: 'bg-violet-100 text-violet-700' }
}

function getLayerBadge(type: string): { text: string; cls: string } {
  const map: Record<string, { text: string; cls: string }> = {
    reasoning:   { text: 'Reasoning',   cls: 'bg-amber-100 text-amber-700' },
    personality: { text: 'Personality', cls: 'bg-pink-100 text-pink-700' },
    context:     { text: 'Context',     cls: 'bg-teal-100 text-teal-700' },
    formatting:  { text: 'Formatting',  cls: 'bg-lime-100 text-lime-700' },
  }
  return map[type] ?? { text: type, cls: 'bg-slate-100 text-slate-600' }
}

function getSkillIcon(category: string): string {
  return category === 'action' ? '⚡' : '🔍'
}

function getLayerIcon(type: string): string {
  const icons: Record<string, string> = {
    reasoning: '🧠', personality: '🎭', context: '🗃️', formatting: '📝',
  }
  return icons[type] ?? '✨'
}

// ─── Empty Drop Zone ─────────────────────────────────────────────────────────

function EmptyDropZone({ id, label }: { id: string; label: string }) {
  const { setNodeRef, isOver } = useDroppable({ id })
  return (
    <div
      ref={setNodeRef}
      className={`
        flex flex-col items-center justify-center gap-2 py-8 rounded-xl border-2 border-dashed
        transition-all duration-200 text-sm
        ${isOver
          ? 'border-indigo-400 bg-indigo-50 text-indigo-600'
          : 'border-slate-200 text-slate-400 bg-slate-50/50'}
      `}
    >
      <svg className="w-6 h-6 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 4v16m8-8H4" />
      </svg>
      <span>{label}</span>
    </div>
  )
}

// ─── Drag Overlay Ghost Card ──────────────────────────────────────────────────

function DragGhost({ item }: { item: Skill | Layer }) {
  const isSkill = 'category' in item
  const badge = isSkill
    ? getSkillBadge((item as Skill).category)
    : getLayerBadge((item as Layer).type)
  const icon = isSkill
    ? getSkillIcon((item as Skill).category)
    : getLayerIcon((item as Layer).type)

  return (
    <div className="bg-white border-2 border-indigo-400 rounded-xl px-3 py-2.5 shadow-2xl
      flex items-center gap-3 pointer-events-none w-64 rotate-2 scale-105">
      <span className="text-lg">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
      </div>
      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${badge.cls}`}>
        {badge.text}
      </span>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────────────

function App() {
  // ── Data State ──
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // ── Agent Config State ──
  const [selectedProfile, setSelectedProfile] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState('')

  // ── Save State ──
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [justSaved, setJustSaved] = useState(false)

  // ── UI State ──
  const [showResume, setShowResume] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'skills' | 'layers'>('skills')

  // ── Bug 3 Fix: Ref for analytics to avoid stale closure ──
  const agentNameRef = useRef(agentName)
  useEffect(() => { agentNameRef.current = agentName }, [agentName])

  // Analytics heartbeat — Bug 3 Fixed: no longer has stale closure
  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      const name = agentNameRef.current
      if (name !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${name}"`)
      } else {
        console.log('[Analytics Heartbeat] User is working on an unnamed agent draft...')
      }
    }, 8000)
    return () => clearInterval(analyticsInterval)
  }, []) // Safe: reads from ref, not stale closure

  // Load saved agents from localStorage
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

  // ── Bug 2 Fix: fetchAPI is NOT called on selections — only on mount + manual ──
  const fetchAPI = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise(resolve => setTimeout(resolve, delay))
      const response = await fetch('/data.json')
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch agent data'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAPI() }, [fetchAPI])

  // ── Bug 5 Fix: compute profile once via useMemo, not twice in JSX ──
  const selectedProfileData = useMemo(
    () => data?.agentProfiles.find(p => p.id === selectedProfile),
    [data, selectedProfile]
  )

  // ── Drag & Drop ──
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(String(event.active.id))
  }, [])

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)
    if (!over || !data) return

    const dragId = String(active.id)
    const dropId = String(over.id)
    const containerId = over.data.current?.sortable?.containerId as string | undefined

    const isSkillItem = data.skills.some(s => s.id === dragId)
    const isLayerItem = data.layers.some(l => l.id === dragId)

    const inSkillZone = dropId === 'skill-dropzone' || containerId === 'skill-sortable'
    const inLayerZone = dropId === 'layer-dropzone' || containerId === 'layer-sortable'

    if (isSkillItem && inSkillZone) {
      if (selectedSkills.includes(dragId)) {
        // Reorder within canvas
        if (selectedSkills.includes(dropId)) {
          setSelectedSkills(prev =>
            arrayMove(prev, prev.indexOf(dragId), prev.indexOf(dropId))
          )
        }
      } else {
        // Add from library
        if (selectedSkills.includes(dropId)) {
          const insertAt = selectedSkills.indexOf(dropId)
          setSelectedSkills(prev => {
            const arr = [...prev, dragId]
            return arrayMove(arr, arr.length - 1, insertAt)
          })
        } else {
          // Bug 1 Fix: never mutate — always spread
          setSelectedSkills(prev => [...prev, dragId])
        }
      }
    }

    if (isLayerItem && inLayerZone) {
      if (selectedLayers.includes(dragId)) {
        if (selectedLayers.includes(dropId)) {
          setSelectedLayers(prev =>
            arrayMove(prev, prev.indexOf(dragId), prev.indexOf(dropId))
          )
        }
      } else {
        if (selectedLayers.includes(dropId)) {
          const insertAt = selectedLayers.indexOf(dropId)
          setSelectedLayers(prev => {
            const arr = [...prev, dragId]
            return arrayMove(arr, arr.length - 1, insertAt)
          })
        } else {
          // Bug 1 Fix: immutable update
          setSelectedLayers(prev => [...prev, dragId])
        }
      }
    }
  }, [data, selectedSkills, selectedLayers])

  // ── Save / Load / Delete ──
  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      alert('Please enter a name for your agent.')
      return
    }
    // Bug 4 Fix: unique ID via crypto.randomUUID() — never use array index as key
    const newAgent: SavedAgent = {
      id: crypto.randomUUID(),
      name: agentName.trim(),
      profileId: selectedProfile,
      skillIds: [...selectedSkills],
      layerIds: [...selectedLayers],
      provider: selectedProvider,
    }
    setSavedAgents(prev => {
      const updated = [...prev, newAgent]
      localStorage.setItem('savedAgents', JSON.stringify(updated))
      return updated
    })
    setAgentName('')
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider])

  const handleDeleteAgent = useCallback((id: string) => {
    setSavedAgents(prev => {
      const updated = prev.filter(a => a.id !== id)
      localStorage.setItem('savedAgents', JSON.stringify(updated))
      return updated
    })
  }, [])

  const handleLoadAgent = useCallback((agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers(agent.layerIds || [])
    setSelectedProvider(agent.provider || '')
    setAgentName(agent.name)
  }, [])

  const handleClearAll = useCallback(() => {
    if (confirm('Clear all saved agents?')) {
      setSavedAgents([])
      localStorage.removeItem('savedAgents')
    }
  }, [])

  // ── Active drag item for overlay ──
  const activeDragItem = useMemo(() => {
    if (!activeId || !data) return null
    return (
      data.skills.find(s => s.id === activeId) ||
      data.layers.find(l => l.id === activeId) ||
      null
    )
  }, [activeId, data])

  // ── Canvas completion score ──
  const completionScore = useMemo(() => {
    let score = 0
    if (selectedProfile) score += 25
    if (selectedSkills.length > 0) score += 25
    if (selectedLayers.length > 0) score += 25
    if (selectedProvider) score += 25
    return score
  }, [selectedProfile, selectedSkills, selectedLayers, selectedProvider])

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}

      {/* ── Header ── */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}
          className="px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
              🤖
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">AI Agent Builder</h1>
              <p className="text-xs text-slate-400 leading-tight">Design your custom AI agent</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            <SessionTimer />

            <button
              onClick={() => setShowResume(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-indigo-600
                border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              My Resume
            </button>

            <button
              onClick={fetchAPI}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-600
                bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              <svg className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              {loading ? 'Loading…' : 'Reload'}
            </button>
          </div>
        </div>
      </header>

      {/* ── Error Banner ── */}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-6 py-3 text-sm text-red-700 flex items-center gap-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
          <button onClick={fetchAPI} className="ml-2 underline font-medium">Retry</button>
        </div>
      )}

      {/* ── Loading Banner ── */}
      {loading && (
        <div className="bg-indigo-50 border-b border-indigo-100 px-6 py-2.5">
          <div className="flex items-center gap-3" style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <span key={i} className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <span className="text-sm text-indigo-600 font-medium">Fetching agent configuration…</span>
          </div>
        </div>
      )}

      {/* ── Main Content ── */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <main
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.5rem',
            padding: '1.5rem 1rem',
          }}>

          {/* ══ LEFT PANEL: Component Library ══ */}
          <div className="flex flex-col gap-4">

            {/* Profile selection */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-5 h-5 bg-indigo-100 rounded-md flex items-center justify-center text-xs">👤</span>
                  Base Profile
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Select one profile as your agent's foundation</p>
              </div>
              <div className="p-4">
                {!data && !loading && (
                  <p className="text-sm text-slate-400 text-center py-4">No data loaded.</p>
                )}
                {data && (
                  <div className="grid grid-cols-2 gap-2">
                    {data.agentProfiles.map(profile => (
                      <button
                        key={profile.id}
                        onClick={() => setSelectedProfile(
                          selectedProfile === profile.id ? '' : profile.id
                        )}
                        className={`
                          text-left p-3 rounded-xl border transition-all duration-150 group
                          ${selectedProfile === profile.id
                            ? 'border-indigo-300 bg-indigo-50 ring-1 ring-indigo-200'
                            : 'border-slate-200 hover:border-indigo-200 hover:bg-slate-50'}
                        `}
                      >
                        <span className="text-xl block mb-1">
                          {PROFILE_ICONS[profile.id] ?? '🤖'}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 block leading-tight">
                          {profile.name}
                        </span>
                        {selectedProfile === profile.id && (
                          <span className="text-xs text-indigo-600 font-medium mt-0.5 block">✓ Selected</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Skills & Layers library with tabs */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex-1">
              <div className="px-5 pt-4 pb-0 border-b border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <span className="w-5 h-5 bg-sky-100 rounded-md flex items-center justify-center text-xs">🧩</span>
                    Component Library
                  </h2>
                  <span className="text-xs text-slate-400 font-medium">Drag → Canvas</span>
                </div>
                <div className="flex gap-0">
                  {(['skills', 'layers'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`
                        px-4 py-2 text-xs font-semibold capitalize border-b-2 transition-colors
                        ${activeTab === tab
                          ? 'border-indigo-500 text-indigo-600'
                          : 'border-transparent text-slate-500 hover:text-slate-700'}
                      `}
                    >
                      {tab} {data ? `(${tab === 'skills' ? data.skills.length : data.layers.length})` : ''}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 overflow-y-auto" style={{ maxHeight: '420px' }}>
                {!data && !loading && (
                  <p className="text-sm text-slate-400 text-center py-8">No data loaded.</p>
                )}
                {data && activeTab === 'skills' && (
                  <div className="flex flex-col gap-2">
                    {data.skills.map(skill => {
                      const badge = getSkillBadge(skill.category)
                      return (
                        <DraggableCard
                          key={skill.id}
                          id={skill.id}
                          label={skill.name}
                          description={skill.description}
                          badge={badge.text}
                          badgeColor={badge.cls}
                          isSelected={selectedSkills.includes(skill.id)}
                          icon={getSkillIcon(skill.category)}
                        />
                      )
                    })}
                  </div>
                )}
                {data && activeTab === 'layers' && (
                  <div className="flex flex-col gap-2">
                    {data.layers.map(layer => {
                      const badge = getLayerBadge(layer.type)
                      return (
                        <DraggableCard
                          key={layer.id}
                          id={layer.id}
                          label={layer.name}
                          description={layer.description}
                          badge={badge.text}
                          badgeColor={badge.cls}
                          isSelected={selectedLayers.includes(layer.id)}
                          icon={getLayerIcon(layer.type)}
                        />
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Provider selection */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-5 h-5 bg-amber-100 rounded-md flex items-center justify-center text-xs">⚡</span>
                  AI Provider
                </h2>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {PROVIDERS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProvider(selectedProvider === p.id ? '' : p.id)}
                    className={`
                      flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium
                      transition-all duration-150
                      ${selectedProvider === p.id
                        ? `${p.color} ring-1 ring-current`
                        : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}
                    `}
                  >
                    <span>{p.icon}</span>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ══ RIGHT PANEL: Agent Canvas ══ */}
          <div className="flex flex-col gap-4">

            {/* Completion meter */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600">Agent Completion</span>
                <span className="text-xs font-bold text-indigo-600">{completionScore}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${completionScore}%`,
                    background: completionScore === 100
                      ? 'linear-gradient(90deg, #10b981, #34d399)'
                      : 'linear-gradient(90deg, #4f46e5, #818cf8)',
                  }}
                />
              </div>
              <div className="flex gap-3 mt-2">
                {[
                  { label: 'Profile', done: !!selectedProfile },
                  { label: 'Skills', done: selectedSkills.length > 0 },
                  { label: 'Layers', done: selectedLayers.length > 0 },
                  { label: 'Provider', done: !!selectedProvider },
                ].map(step => (
                  <div key={step.label} className="flex items-center gap-1">
                    <span className={`w-3 h-3 rounded-full flex-shrink-0 transition-colors ${step.done ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                    <span className={`text-xs ${step.done ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Canvas card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex-1">
              <div className="px-5 py-4 border-b border-slate-100"
                style={{ background: 'linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%)' }}>
                <h2 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-5 h-5 bg-white rounded-md flex items-center justify-center text-xs shadow-sm">🖼️</span>
                  Agent Canvas
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Drop components here • Drag to reorder</p>
              </div>

              <div className="p-5 flex flex-col gap-5">
                {/* Profile section */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Profile</h3>
                  {selectedProfileData ? (
                    <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 rounded-xl p-3">
                      <span className="text-2xl">{PROFILE_ICONS[selectedProfile] ?? '🤖'}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{selectedProfileData.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {selectedProfileData.description}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedProfile('')}
                        className="ml-auto text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
                        aria-label="Remove profile"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 py-3 px-4 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                      <span className="text-slate-300 text-sm">←</span>
                      <span className="text-xs text-slate-400">Select a profile from the left panel</span>
                    </div>
                  )}
                </div>

                {/* Skills drop zone */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    Skills
                    {selectedSkills.length > 0 && (
                      <span className="text-xs bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded-full font-bold">
                        {selectedSkills.length}
                      </span>
                    )}
                  </h3>
                  {selectedSkills.length === 0 ? (
                    <EmptyDropZone id="skill-dropzone" label="Drag skills here" />
                  ) : (
                    <SortableContext
                      id="skill-sortable"
                      items={selectedSkills}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="flex flex-col gap-2">
                        {selectedSkills.map(skillId => {
                          const skill = data?.skills.find(s => s.id === skillId)
                          if (!skill) return null
                          const badge = getSkillBadge(skill.category)
                          return (
                            <SortableCanvasItem
                              key={skillId}
                              id={skillId}
                              label={skill.name}
                              badge={badge.text}
                              badgeColor={badge.cls}
                              icon={getSkillIcon(skill.category)}
                              onRemove={() =>
                                setSelectedSkills(prev => prev.filter(id => id !== skillId))
                              }
                            />
                          )
                        })}
                      </div>
                    </SortableContext>
                  )}
                </div>

                {/* Layers drop zone */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    Personality Layers
                    {selectedLayers.length > 0 && (
                      <span className="text-xs bg-pink-100 text-pink-700 px-1.5 py-0.5 rounded-full font-bold">
                        {selectedLayers.length}
                      </span>
                    )}
                  </h3>
                  {selectedLayers.length === 0 ? (
                    <EmptyDropZone id="layer-dropzone" label="Drag layers here" />
                  ) : (
                    <SortableContext
                      id="layer-sortable"
                      items={selectedLayers}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="flex flex-col gap-2">
                        {selectedLayers.map(layerId => {
                          const layer = data?.layers.find(l => l.id === layerId)
                          if (!layer) return null
                          const badge = getLayerBadge(layer.type)
                          return (
                            <SortableCanvasItem
                              key={layerId}
                              id={layerId}
                              label={layer.name}
                              badge={badge.text}
                              badgeColor={badge.cls}
                              icon={getLayerIcon(layer.type)}
                              onRemove={() =>
                                setSelectedLayers(prev => prev.filter(id => id !== layerId))
                              }
                            />
                          )
                        })}
                      </div>
                    </SortableContext>
                  )}
                </div>

                {/* Provider */}
                {selectedProvider && (
                  <div>
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Provider</h3>
                    <div className="flex items-center gap-2">
                      {(() => {
                        const p = PROVIDERS.find(p => p.id === selectedProvider)
                        return p ? (
                          <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium ${p.color}`}>
                            {p.icon} {p.label}
                          </span>
                        ) : null
                      })()}
                    </div>
                  </div>
                )}

                {/* Save form */}
                <div className="border-t border-slate-100 pt-4 mt-auto">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Save Agent</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Name your agent…"
                      value={agentName}
                      onChange={e => setAgentName(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSaveAgent()}
                      className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300
                        placeholder-slate-300 text-slate-800 transition"
                    />
                    <button
                      onClick={handleSaveAgent}
                      disabled={!agentName.trim()}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200
                        ${justSaved
                          ? 'bg-emerald-500 text-white'
                          : agentName.trim()
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
                      `}
                    >
                      {justSaved ? '✓ Saved!' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <DragOverlay dropAnimation={{ duration: 200, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
          {activeDragItem && <DragGhost item={activeDragItem} />}
        </DragOverlay>
      </DndContext>

      {/* ── Saved Agents ── */}
      {savedAgents.length > 0 && (
        <section style={{ maxWidth: '1280px', margin: '0 auto' }} className="px-4 pb-10">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-emerald-100 rounded-md flex items-center justify-center text-xs">💾</span>
                <h2 className="text-sm font-semibold text-slate-700">Saved Agents</h2>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                  {savedAgents.length}
                </span>
              </div>
              <button
                onClick={handleClearAll}
                className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors px-2 py-1 rounded hover:bg-red-50"
              >
                Clear All
              </button>
            </div>

            <div className="p-5 grid gap-4"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
              {/* Bug 4 Fix: key={agent.id} — uses unique UUID, not array index */}
              {savedAgents.map(agent => {
                const profile = data?.agentProfiles.find(p => p.id === agent.profileId)
                const provider = PROVIDERS.find(p => p.id === agent.provider)
                return (
                  <div key={agent.id}
                    className="border border-slate-200 rounded-xl p-4 hover:border-indigo-200
                      hover:shadow-md transition-all duration-200 flex flex-col gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 truncate">{agent.name}</h3>
                      {profile && (
                        <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                          <span>{PROFILE_ICONS[agent.profileId] ?? '🤖'}</span>
                          {profile.name}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {agent.skillIds.length > 0 && (
                        <span className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5 rounded-full">
                          ⚡ {agent.skillIds.length} skill{agent.skillIds.length !== 1 ? 's' : ''}
                        </span>
                      )}
                      {agent.layerIds.length > 0 && (
                        <span className="text-xs bg-pink-50 text-pink-700 border border-pink-100 px-2 py-0.5 rounded-full">
                          🎭 {agent.layerIds.length} layer{agent.layerIds.length !== 1 ? 's' : ''}
                        </span>
                      )}
                      {provider && (
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${provider.color}`}>
                          {provider.icon} {provider.label}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 pt-1 border-t border-slate-100 mt-auto">
                      <button
                        onClick={() => handleLoadAgent(agent)}
                        className="flex-1 py-1.5 text-xs font-semibold bg-indigo-600 text-white
                          rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDeleteAgent(agent.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-500 border border-red-200
                          rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-6 py-4 text-center text-xs text-slate-400">
        Built by <span className="font-semibold text-slate-600">Shahadath</span> · AI Agent Builder Challenge
        <button
          onClick={() => setShowResume(true)}
          className="ml-3 text-indigo-500 hover:text-indigo-700 underline font-medium transition-colors"
        >
          View Resume →
        </button>
      </footer>
    </div>
  )
}

export default App
