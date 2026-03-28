import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Brain, Layers, Trash2 } from 'lucide-react'
import type { BuilderItem } from '../types'


interface Props {
  item: BuilderItem
  onRemove: (id: string) => void
}

export default function SortableBuilderItem({ item, onRemove }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div
        {...attributes}
        {...listeners}
        className="flex flex-1 cursor-grab items-center gap-3 active:cursor-grabbing"
      >
        <div className="rounded-xl bg-slate-100 p-2">
          {item.kind === 'skill' ? (
            <Brain className="h-5 w-5 text-slate-700" />
          ) : (
            <Layers className="h-5 w-5 text-slate-700" />
          )}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{item.name}</p>
          <p className="text-sm text-slate-500">{item.subtitle}</p>
        </div>
      </div>

      <button
        onClick={() => onRemove(item.id)}
        className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  )
}