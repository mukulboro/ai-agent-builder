import { useEffect } from 'react'
import { DndContext, DragOverlay, type DragEndEvent } from '@dnd-kit/core'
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

  // Session timer
  useEffect(() => {
    const interval = setInterval(incrementSessionTime, 1000)
    return () => clearInterval(interval)
  }, [incrementSessionTime])

  // Analytics heartbeat — uses getState() to avoid stale closure
  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      const currentName = useAgentStore.getState().agentName
      if (currentName !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${currentName}"`)
      } else {
        console.log('[Analytics Heartbeat] User is working on an unnamed agent draft...')
      }
    }, 8000)
    return () => clearInterval(analyticsInterval)
  }, [])

  // Fetch data on initial mount
  useEffect(() => {
    fetchAPI()
  }, [fetchAPI])

  // Handle drag end — update store based on dropped item
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const itemType = active.data.current?.type
    const itemId = active.data.current?.id
    const slotType = over.data.current?.type

    // Reject wrong type drops
    if (itemType !== slotType) return

    // Update store based on type
    if (itemType === 'profile') {
      setSelectedProfile(itemId)
    } else if (itemType === 'skill') {
      addSkill(itemId)
    } else if (itemType === 'layer') {
      addLayer(itemId)
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen p-lg bg-bg-main">
        <Header />
        <div className="panel p-xl text-center">
          <p className="text-text-secondary">Fetching configuration data... (1-3 seconds)</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen p-lg bg-bg-main">
        <Header />
        <div className="panel p-xl text-center text-red-500">Error: {error}</div>
      </div>
    )
  }

  // No data state
  if (!data) {
    return (
      <div className="min-h-screen p-lg bg-bg-main">
        <Header />
        <div className="panel p-xl text-center">
          <p className="text-text-muted">No data loaded.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-lg bg-bg-main">
      <Header />

      <DndContext onDragEnd={handleDragEnd}>
        <main className="flex flex-col gap-lg">
          {/* 3-panel layout - fixed widths as per DESIGN-v2.md */}
          <div className="flex gap-md min-h-[400px]">
            {/* Left panel - 260px fixed */}
            <div className="w-[260px] flex-shrink-0">
              <ComponentLibrary />
            </div>

            {/* Center panel - auto width */}
            <div className="flex-1">
              <AssemblyCanvas />
            </div>

            {/* Right panel - 300px fixed */}
            <div className="w-[300px] flex-shrink-0">
              <AgentPreview />
            </div>
          </div>

          {/* Saved agents gallery */}
          <SavedAgentsGallery />

          {/* Drag overlay */}
          <DragOverlay>
            <div className="opacity-70" />
          </DragOverlay>
        </main>
      </DndContext>
    </div>
  )
}

export default App
