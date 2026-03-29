import { useCallback, useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { Loader2, AlertTriangle } from 'lucide-react'
import { AgentBuilderProvider, useAgentBuilder } from './context/AgentBuilderContext'
import { useAgentData } from './hooks/useAgentData'
import { AI_PROVIDERS } from './types'
import { Header } from './components/Header'
import { ComponentLibrary } from './components/ComponentLibrary'
import { AgentWorkspace } from './components/AgentWorkspace'
import { SavedAgents } from './components/SavedAgents'
import { ToastContainer } from './components/Toast'
import { CVPage } from './components/CVPage'

function DragOverlayContent({
  activeId,
  activeType,
  data,
}: {
  activeId: string | null
  activeType: string | null
  data: import('./types').AgentData
}) {
  if (!activeId || !activeType) return null

  if (activeType === 'profile') {
    const profile = data.agentProfiles.find((p) => p.id === activeId)
    if (!profile) return null
    return (
      <div
        className="px-4 py-2.5 rounded-xl glass-card shadow-xl text-sm font-medium text-text-primary cursor-grabbing max-w-[220px]"
        style={{ borderColor: 'rgba(139,92,246,0.4)', boxShadow: '0 8px 24px rgba(139,92,246,0.25)' }}
      >
        {profile.name}
      </div>
    )
  }

  if (activeType === 'skill') {
    const skill = data.skills.find((s) => s.id === activeId)
    if (!skill) return null
    return (
      <div
        className="px-4 py-2.5 rounded-xl glass-card shadow-xl text-sm font-medium text-text-primary cursor-grabbing max-w-[220px]"
        style={{ borderColor: 'rgba(245,158,11,0.4)', boxShadow: '0 8px 24px rgba(245,158,11,0.2)' }}
      >
        {skill.name}
      </div>
    )
  }

  if (activeType === 'layer') {
    const layer = data.layers.find((l) => l.id === activeId)
    if (!layer) return null
    return (
      <div
        className="px-4 py-2.5 rounded-xl glass-card shadow-xl text-sm font-medium text-text-primary cursor-grabbing max-w-[220px]"
        style={{ borderColor: 'rgba(236,72,153,0.4)', boxShadow: '0 8px 24px rgba(236,72,153,0.2)' }}
      >
        {layer.name}
      </div>
    )
  }

  if (activeType === 'provider') {
    const provider = AI_PROVIDERS.find((p) => p.id === activeId)
    if (!provider) return null
    return (
      <div
        className="px-4 py-2.5 rounded-xl glass-card shadow-xl text-sm font-medium text-text-primary cursor-grabbing max-w-[220px]"
        style={{ borderColor: `${provider.color}50`, boxShadow: `0 8px 24px ${provider.color}30` }}
      >
        {provider.name}
      </div>
    )
  }

  return null
}

function AppContent() {
  const { data, loading, error, refetch } = useAgentData()
  const { dispatch } = useAgentBuilder()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [activeType, setActiveType] = useState<string | null>(null)
  const [showCV, setShowCV] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string)
    setActiveType((event.active.data.current?.type as string) ?? null)
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveId(null)
      setActiveType(null)
      const { active, over } = event
      if (!over) return

      const itemType = active.data.current?.type as string
      const itemId = active.id as string

      if (over.id === 'profile-zone' && itemType === 'profile') {
        dispatch({ type: 'SET_PROFILE', payload: itemId })
      }
      if (over.id === 'skills-zone' && itemType === 'skill') {
        dispatch({ type: 'ADD_SKILL', payload: itemId })
      }
      if (over.id === 'layers-zone' && itemType === 'layer') {
        dispatch({ type: 'ADD_LAYER', payload: itemId })
      }
      if (over.id === 'provider-zone' && itemType === 'provider') {
        dispatch({ type: 'SET_PROVIDER', payload: itemId })
      }
    },
    [dispatch],
  )

  const handleDragCancel = useCallback(() => {
    setActiveId(null)
    setActiveType(null)
  }, [])

  const overlayContent = useMemo(() => {
    if (!data || !activeId) return null
    return <DragOverlayContent activeId={activeId} activeType={activeType} data={data} />
  }, [activeId, activeType, data])

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-5 animate-fade-in">
          <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/40">
            <Loader2 className="w-9 h-9 text-white animate-spin" />
          </div>
          <div className="text-center glass-card px-8 py-5 rounded-2xl">
            <p className="text-lg font-bold text-text-primary">
              Loading AI Agent Builder
            </p>
            <p className="text-sm text-text-muted mt-1">
              Fetching configuration data…
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="glass-card p-8 max-w-md text-center space-y-4 animate-fade-in-up">
          <div className="w-14 h-14 rounded-xl bg-danger/10 border border-danger/30 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-7 h-7 text-danger" />
          </div>
          <div>
            <p className="text-lg font-semibold text-text-primary">Failed to Load Data</p>
            <p className="text-sm text-text-muted mt-1">{error}</p>
          </div>
          <button
            onClick={refetch}
            className="px-6 py-2.5 bg-linear-to-r from-primary to-primary-dark text-white font-medium text-sm rounded-xl hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!data) return null

  if (showCV) {
    return <CVPage onBack={() => setShowCV(false)} />
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {/* Full-height wrapper — bg.png shows through all transparent panels */}
      <div className="flex flex-col min-h-screen">
        {/* Sticky glass header */}
        <Header loading={loading} onRefetch={refetch} onViewCV={() => setShowCV(true)} />

        {/* Two-column main — both panels are glass-panel */}
        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left: Component Library */}
          <div
            className="glass-panel w-full lg:w-[400px] xl:w-[440px] shrink-0 overflow-hidden flex flex-col border-r"
            style={{ borderRightColor: 'rgba(100,200,230,0.10)' }}
          >
            <ComponentLibrary data={data} />
          </div>

          {/* Right: Agent Workspace */}
          <div className="flex-1 overflow-hidden flex flex-col glass-panel border-l-0">
            <AgentWorkspace data={data} />
          </div>
        </main>

        {/* Bottom: Saved Agents */}
        <SavedAgents data={data} />
        <ToastContainer />
      </div>

      <DragOverlay dropAnimation={null}>{overlayContent}</DragOverlay>
    </DndContext>
  )
}

export default function App() {
  return (
    <AgentBuilderProvider>
      <AppContent />
    </AgentBuilderProvider>
  )
}
