import { useEffect, useState } from 'react'
import { DndContext, DragOverlay, type DragEndEvent, type DragStartEvent } from '@dnd-kit/core'
import { useAgentStore } from './store'
import { Header } from './components/Header'
import { ComponentLibrary } from './components/ComponentLibrary'
import { AssemblyCanvas } from './components/AssemblyCanvas'
import { AgentPreview } from './components/AgentPreview'
import { SavedAgentsGallery } from './components/SavedAgentsGallery'

function App() {
  const {
    data,
    loading,
    error,
    fetchAPI,
    incrementSessionTime,
    setSelectedProfile,
    addSkill,
    addLayer,
  } = useAgentStore()

  const [activeItem, setActiveItem] = useState<{
    id: string
    name: string
    type: 'profile' | 'skill' | 'layer'
  } | null>(null)

  useEffect(() => {
    const interval = setInterval(incrementSessionTime, 1000)
    return () => clearInterval(interval)
  }, [incrementSessionTime])

  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      // useAgentStore.getState().agentName — direct store access fixes stale closure
    }, 8000)
    return () => clearInterval(analyticsInterval)
  }, [])

  useEffect(() => {
    fetchAPI()
  }, [fetchAPI])

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    setActiveItem({
      id: active.id as string,
      name: active.data.current?.name as string,
      type: active.data.current?.type as 'profile' | 'skill' | 'layer',
    })
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveItem(null)

    if (!over) return

    const itemType = active.data.current?.type
    const itemId = active.data.current?.id
    const slotType = over.data.current?.type

    if (itemType !== slotType) return

    if (itemType === 'profile') setSelectedProfile(itemId)
    else if (itemType === 'skill') addSkill(itemId)
    else if (itemType === 'layer') addLayer(itemId)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-tertiary grid grid-rows-[auto_1fr]">
        <Header />
        <main className="flex items-center justify-center">
          <p className="font-mono text-base tracking-wider text-text-tertiary animate-pulse">
            [FETCHING_CONFIGURATION...]
          </p>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg-tertiary grid grid-rows-[auto_1fr]">
        <Header />
        <main className="flex items-center justify-center">
          <p className="text-[#E24B4A] text-base">Error: {error}</p>
        </main>
      </div>
    )
  }

  if (!data) return null

  // Chip color classes for drag overlay
  const chipColors: Record<string, string> = {
    profile: 'bg-profile-bg text-profile-text border-profile-border',
    skill: 'bg-skill-bg text-skill-text border-skill-border',
    layer: 'bg-layer-bg text-layer-text border-layer-border',
  }

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="h-screen bg-bg-tertiary grid grid-rows-[auto_1fr_auto] overflow-hidden">
        <Header />

        {/* Responsive grid */}
        <div className="layout-grid">
          <ComponentLibrary />
          <AssemblyCanvas />
          <AgentPreview />
        </div>

        <SavedAgentsGallery />

        {/* Drag overlay shows the dragged chip */}
        <DragOverlay>
          {activeItem && (
            <div
              className={`inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border shadow-lg cursor-grabbing ${chipColors[activeItem.type]}`}
            >
              {activeItem.name}
            </div>
          )}
        </DragOverlay>
      </div>
    </DndContext>
  )
}

export default App
