import { useCallback, useMemo } from 'react'
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { useState } from 'react'
import { Loader2, AlertTriangle } from 'lucide-react'
import { AgentBuilderProvider, useAgentBuilder } from './context/AgentBuilderContext'
import { useAgentData } from './hooks/useAgentData'
import { Header } from './components/Header'
import { ComponentLibrary } from './components/ComponentLibrary'
import { AgentWorkspace } from './components/AgentWorkspace'
import { SavedAgents } from './components/SavedAgents'
import { ToastContainer } from './components/Toast'

function DragOverlayContent({
  activeId,
  data,
}: {
  activeId: string | null
  data: import('./types').AgentData
}) {
  if (!activeId) return null

  const skill = data.skills.find((s) => s.id === activeId)
  if (skill) {
    return (
      <div className="px-4 py-2.5 rounded-xl glass-card border-skill/40 shadow-xl shadow-skill/20 text-sm font-medium text-text-primary cursor-grabbing max-w-[200px]">
        {skill.name}
      </div>
    )
  }

  const layer = data.layers.find((l) => l.id === activeId)
  if (layer) {
    return (
      <div className="px-4 py-2.5 rounded-xl glass-card border-layer/40 shadow-xl shadow-layer/20 text-sm font-medium text-text-primary cursor-grabbing max-w-[200px]">
        {layer.name}
      </div>
    )
  }

  return null
}

function AppContent() {
  const { data, loading, error, refetch } = useAgentData()
  const { dispatch } = useAgentBuilder()
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveId(null)
      const { active, over } = event
      if (!over) return
      const itemType = active.data.current?.type as string
      const itemId = active.id as string
      if (over.id === 'skills-zone' && itemType === 'skill') {
        dispatch({ type: 'ADD_SKILL', payload: itemId })
      }
      if (over.id === 'layers-zone' && itemType === 'layer') {
        dispatch({ type: 'ADD_LAYER', payload: itemId })
      }
    },
    [dispatch],
  )

  const handleDragCancel = useCallback(() => setActiveId(null), [])

  const overlayContent = useMemo(() => {
    if (!data || !activeId) return null
    return <DragOverlayContent activeId={activeId} data={data} />
  }, [activeId, data])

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
        <Header loading={loading} onRefetch={refetch} />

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
