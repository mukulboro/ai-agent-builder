import { useState, useEffect, useRef, useCallback } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import { useAgentData } from './hooks/useAgentData'
import { SessionTimer } from './components/SessionTimer'
import { ConfigPanel } from './components/ConfigPanel'
import { AgentPreview } from './components/AgentPreview'
import { SavedAgentsList } from './components/SavedAgentsList'
import { ConfirmDialog } from './components/ConfirmDialog'
import { STORAGE_KEYS } from './constants'
import type { SavedAgent } from './types'

/** Backfill id for legacy localStorage entries. */
function migrateSavedAgents(raw: unknown): SavedAgent[] {
  if (!Array.isArray(raw)) return []
  let needsWrite = false
  const migrated: SavedAgent[] = (raw as SavedAgent[]).map((entry) => {
    if (!entry.id) {
      needsWrite = true
      return { ...entry, id: crypto.randomUUID() }
    }
    return entry
  })
  if (needsWrite) {
    localStorage.setItem(STORAGE_KEYS.SAVED_AGENTS, JSON.stringify(migrated))
  }
  return migrated
}

/** Persist saved agents to localStorage (side-effect-free from updaters). */
function syncToStorage(agents: SavedAgent[]) {
  localStorage.setItem(STORAGE_KEYS.SAVED_AGENTS, JSON.stringify(agents))
}

function App() {
  const { data, loading, error, fetchAPI } = useAgentData()

  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')

  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_AGENTS)
    if (saved) {
      try {
        return migrateSavedAgents(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved agents', e)
      }
    }
    return []
  })

  // Edit mode — tracks which saved agent is being edited (null = create mode)
  const [editingAgentId, setEditingAgentId] = useState<string | null>(null)
  const editingAgentIdRef = useRef(editingAgentId)
  editingAgentIdRef.current = editingAgentId

  // ── Toast with proper cleanup ──────────────────────────
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout>>(null)

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    // Clear any existing toast timer before starting a new one
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ message, type })
    toastTimerRef.current = setTimeout(() => setToast(null), 3000)
  }, [])

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  // Confirm dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string
    message: string
    confirmLabel: string
    variant: 'danger' | 'default'
    onConfirm: () => void
  } | null>(null)

  // Analytics heartbeat
  const agentNameRef = useRef(agentName)
  agentNameRef.current = agentName

  useEffect(() => {
    const id = setInterval(() => {
      const name = agentNameRef.current
      if (name !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${name}"`)
      } else {
        console.log(`[Analytics Heartbeat] User is working on an unnamed agent draft...`)
      }
    }, 8000)
    return () => clearInterval(id)
  }, [])

  // ── Helpers ─────────────────────────────────────────────

  const resetForm = () => {
    setAgentName('')
    setSelectedProfile('')
    setSelectedSkills([])
    setSelectedLayers([])
    setSelectedProvider('')
    setEditingAgentId(null)
  }

  // ── Selection handlers ────────────────────────────────

  const handleSkillAdd = (skillId: string) => {
    setSelectedSkills((prev) => prev.includes(skillId) ? prev : [...prev, skillId])
  }

  const handleLayerAdd = (layerId: string) => {
    setSelectedLayers((prev) => prev.includes(layerId) ? prev : [...prev, layerId])
  }

  // ── Reorder handlers (DnD) ────────────────────────────

  const handleSkillReorder = (activeId: string, overId: string) => {
    setSelectedSkills((prev) => {
      const oldIndex = prev.indexOf(activeId)
      const newIndex = prev.indexOf(overId)
      if (oldIndex === -1 || newIndex === -1) return prev
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  const handleLayerReorder = (activeId: string, overId: string) => {
    setSelectedLayers((prev) => {
      const oldIndex = prev.indexOf(activeId)
      const newIndex = prev.indexOf(overId)
      if (oldIndex === -1 || newIndex === -1) return prev
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  const handleSavedAgentReorder = (activeId: string, overId: string) => {
    setSavedAgents((prev) => {
      const oldIndex = prev.findIndex((a) => a.id === activeId)
      const newIndex = prev.findIndex((a) => a.id === overId)
      if (oldIndex === -1 || newIndex === -1) return prev
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  // Sync savedAgents to localStorage whenever it changes
  useEffect(() => {
    syncToStorage(savedAgents)
  }, [savedAgents])

  // ── Save / Update ─────────────────────────────────────

  const handleSaveAgent = () => {
    const trimmedName = agentName.trim()
    if (!trimmedName) {
      showToast('Give your agent a name first.', 'error')
      return
    }
    if (trimmedName.length < 3) {
      showToast('Agent name must be at least 3 characters.', 'error')
      return
    }
    if (trimmedName.length > 20) {
      showToast('Agent name can\'t exceed 20 characters.', 'error')
      return
    }
    if (!selectedProfile) {
      showToast('Pick a base profile before saving.', 'error')
      return
    }
    if (!selectedProvider) {
      showToast('Select an AI provider before saving.', 'error')
      return
    }

    if (editingAgentId) {
      // Update existing agent — functional update to avoid stale closure
      const currentEditId = editingAgentId
      setSavedAgents((prev) =>
        prev.map((agent) =>
          agent.id === currentEditId
            ? {
                ...agent,
                name: trimmedName,
                profileId: selectedProfile,
                skillIds: [...selectedSkills],
                layerIds: [...selectedLayers],
                provider: selectedProvider,
              }
            : agent
        )
      )
      showToast(`Agent "${trimmedName}" updated successfully!`)
    } else {
      // Create new agent — functional update
      const newAgent: SavedAgent = {
        id: crypto.randomUUID(),
        name: trimmedName,
        profileId: selectedProfile,
        skillIds: [...selectedSkills],
        layerIds: [...selectedLayers],
        provider: selectedProvider,
      }
      setSavedAgents((prev) => [...prev, newAgent])
      showToast(`Agent "${trimmedName}" saved successfully!`)
    }

    resetForm()
  }

  // ── Load ──────────────────────────────────────────────

  const handleLoadAgent = (agent: SavedAgent) => {
    setEditingAgentId(agent.id)
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills([...(agent.skillIds || [])])
    setSelectedLayers([...(agent.layerIds || [])])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }

  // ── Delete (with confirmation) ────────────────────────

  const handleDeleteAgent = (agentId: string) => {
    const agent = savedAgents.find((a) => a.id === agentId)
    setConfirmDialog({
      title: 'Delete Agent',
      message: `Are you sure you want to delete "${agent?.name || 'this agent'}"? This cannot be undone.`,
      confirmLabel: 'Delete',
      variant: 'danger',
      onConfirm: () => {
        setSavedAgents((prev) => prev.filter((a) => a.id !== agentId))
        // Use ref to avoid stale closure on editingAgentId
        if (editingAgentIdRef.current === agentId) resetForm()
        setConfirmDialog(null)
      },
    })
  }

  // ── Clear All (with confirmation) ─────────────────────

  const handleClearAll = () => {
    setConfirmDialog({
      title: 'Clear All Agents',
      message: `This will permanently delete all ${savedAgents.length} saved agent${savedAgents.length === 1 ? '' : 's'}. This cannot be undone.`,
      confirmLabel: 'Clear All',
      variant: 'danger',
      onConfirm: () => {
        setSavedAgents([])
        localStorage.removeItem(STORAGE_KEYS.SAVED_AGENTS)
        resetForm()
        setConfirmDialog(null)
      },
    })
  }

  // ── Cancel Edit ───────────────────────────────────────

  const handleCancelEdit = () => resetForm()

  // ── Render ────────────────────────────────────────────

  return (
    <div className="flex min-h-screen flex-col bg-surface-alt px-4 py-6 sm:px-6 lg:px-8">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-4 right-4 z-50 rounded-lg px-4 py-3 text-sm font-medium shadow-lg transition-all duration-200 ${
            toast.type === 'success'
              ? 'border border-emerald-800 bg-emerald-900/20 text-success'
              : 'border border-red-800 bg-red-900/20 text-error'
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmDialog !== null}
        title={confirmDialog?.title ?? ''}
        message={confirmDialog?.message ?? ''}
        confirmLabel={confirmDialog?.confirmLabel}
        variant={confirmDialog?.variant}
        onConfirm={confirmDialog?.onConfirm ?? (() => {})}
        onCancel={() => setConfirmDialog(null)}
      />

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
              AI Agent Builder
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Design your custom AI personality and capability set.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-3 sm:mt-0">
            <button
              onClick={fetchAPI}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-text-secondary shadow-sm transition-colors hover:bg-surface-hover disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && (
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {loading ? 'Loading...' : 'Reload Data'}
            </button>
            <SessionTimer />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <ConfigPanel
            data={data}
            loading={loading}
            error={error}
            selectedProfile={selectedProfile}
            selectedProvider={selectedProvider}
            onProfileChange={setSelectedProfile}
            onSkillAdd={handleSkillAdd}
            onLayerAdd={handleLayerAdd}
            onProviderChange={setSelectedProvider}
          />
          <AgentPreview
            data={data}
            selectedProfile={selectedProfile}
            selectedSkills={selectedSkills}
            selectedLayers={selectedLayers}
            selectedProvider={selectedProvider}
            agentName={agentName}
            isEditing={editingAgentId !== null}
            onAgentNameChange={setAgentName}
            onRemoveSkill={(id) => setSelectedSkills((prev) => prev.filter((s) => s !== id))}
            onRemoveLayer={(id) => setSelectedLayers((prev) => prev.filter((l) => l !== id))}
            onReorderSkills={handleSkillReorder}
            onReorderLayers={handleLayerReorder}
            onSaveAgent={handleSaveAgent}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        <SavedAgentsList
          savedAgents={savedAgents}
          data={data}
          editingAgentId={editingAgentId}
          onLoadAgent={handleLoadAgent}
          onDeleteAgent={handleDeleteAgent}
          onReorderAgents={handleSavedAgentReorder}
          onClearAll={handleClearAll}
        />
      </main>
    </div>
  )
}

export default App
