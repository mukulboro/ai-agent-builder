import {
  DndContext,
  closestCenter,
  DragOverlay,
  defaultDropAnimationSideEffects,
  type DropAnimation
} from '@dnd-kit/core';
import { Toaster } from 'sonner';
import {
  Header,
  Sidebar,
  Canvas,
  AgentPreview,
  SavedAgentsGrid,
  DraggableItem
} from './components';
import { ErrorState } from './components/layout/ErrorState';
import { useAgentDnd } from './hooks/useAgentDnd';
import {
  AgentBuilderProvider,
  useAgentBuilderContext
} from './contexts/AgentBuilderContext';

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: {
        opacity: '0.5'
      }
    }
  })
};

function AppContent() {
  const { data, error, handleSkillAdd, handleLayerAdd, sessionTime } =
    useAgentBuilderContext();

  const { activeItem, sensors, handleDragStart, handleDragEnd } = useAgentDnd({
    onSkillAdd: handleSkillAdd,
    onLayerAdd: handleLayerAdd
  });

  if (error && !data) {
    return <ErrorState message={error} />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Toaster position="top-right" richColors closeButton />

      <div className="layout-container">
        <Header sessionTime={sessionTime} />

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <main className="flex flex-col lg:flex-row gap-8 items-start">
            <Sidebar />
            <Canvas />
            <AgentPreview />
          </main>

          <DragOverlay dropAnimation={dropAnimation}>
            {activeItem ? (
              <div className="w-64 rotate-3 scale-110 shadow-2xl opacity-90">
                <DraggableItem item={activeItem.item} type={activeItem.type} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        <SavedAgentsGrid />
      </div>
    </div>
  );
}

function App() {
  return (
    <AgentBuilderProvider>
      <AppContent />
    </AgentBuilderProvider>
  );
}

export default App;
