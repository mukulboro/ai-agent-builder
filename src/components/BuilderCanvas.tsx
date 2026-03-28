import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core/dist/types'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { BuilderItem } from '../types'
import EmptyState from './EmptyState'
import SortableBuilderItem from './SortableBuilderItem'

interface BuilderCanvasProps {
  items: BuilderItem[]
  onRemove: (id: string) => void
  onDragEnd: (event: DragEndEvent) => void
}

export default function BuilderCanvas({
  items,
  onRemove,
  onDragEnd,
}: BuilderCanvasProps) {
  const sensors = useSensors(useSensor(PointerSensor))

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">Agent Stack</p>
        <div className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {items.length} items
        </div>
      </div>

      {items.length > 0 ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={items.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {items.map((item) => (
                <SortableBuilderItem
                  key={item.id}
                  item={item}
                  onRemove={onRemove}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      ) : (
        <EmptyState
          title="No items added yet"
          description="Add skills and layers to start building your AI agent."
        />
      )}
    </div>
  )
}