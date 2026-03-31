import { memo, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { ConfirmModal } from "../../../shared/ui/ConfirmModal";
import type { BuilderBlock, BuilderBlockKind } from "../types";

interface CanvasBlockCardProps {
  block: BuilderBlock;
  description: string;
  isSelected: boolean;
  meta: string;
  title: string;
  onRemove: (blockId: string) => void;
  onSelect: (blockId: string) => void;
}

export const CanvasBlockCard = memo(function CanvasBlockCard({
  block,
  description,
  isSelected,
  meta,
  title,
  onRemove,
  onSelect,
}: CanvasBlockCardProps) {
  const [isRemoveModalOpen, setRemoveModalOpen] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id,
    data: {
      source: "canvas",
      block,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const borderColors: Record<BuilderBlockKind, string> = {
    profile: "border-l-accent-profile",
    provider: "border-l-accent-provider",
    skill: "border-l-accent-skill",
    layer: "border-l-accent-layer",
  };

  const metaColors: Record<BuilderBlockKind, string> = {
    profile: "text-accent-profile",
    provider: "text-accent-provider",
    skill: "text-accent-skill",
    layer: "text-accent-layer",
  };

  const dragHandleStyles: Record<BuilderBlockKind, string> = {
    profile:
      "bg-blue-950 text-blue-100 border-blue-800 hover:bg-blue-900 hover:border-blue-700 shadow-sm",
    provider:
      "bg-yellow-950 text-yellow-100 border-yellow-800 hover:bg-yellow-900 hover:border-yellow-700 shadow-sm",
    skill:
      "bg-emerald-950 text-emerald-100 border-emerald-800 hover:bg-emerald-900 hover:border-emerald-700 shadow-sm",
    layer:
      "bg-violet-950 text-violet-100 border-violet-800 hover:bg-violet-900 hover:border-violet-700 shadow-sm",
  };

  return (
    <article
      className={`rounded-[14px] bg-surface-raised border border-border border-l-[3px] transition-[background-color,border-color,box-shadow,opacity] duration-180 hover:bg-[#161b3acc] hover:border-y-border-strong hover:border-r-border-strong ${borderColors[block.kind]} ${isSelected ? "!border-accent shadow-[0_0_0_1px_var(--color-accent),0_0_24px_rgba(99,102,241,0.1)] hover:border-accent" : ""} ${isDragging ? "opacity-50" : ""}`}
      ref={setNodeRef}
      role="listitem"
      style={style}
    >
      <div className="flex items-start gap-2 p-3.5">
        <button
          aria-pressed={isSelected}
          className="grid flex-1 min-w-0 gap-2 rounded-[10px] text-left"
          onClick={() => onSelect(block.id)}
          type="button"
        >
          <div>
            <p
              className={`m-0 text-[0.68rem] font-bold tracking-wider uppercase ${metaColors[block.kind]}`}
            >
              {meta}
            </p>
            <h3 className="m-0 text-[0.9rem] font-semibold leading-[1.3] text-text-main line-clamp-1">
              {title}
            </h3>
          </div>
          <p className="m-0 text-text-soft text-[0.8rem] leading-[1.45] line-clamp-2">
            {description}
          </p>
        </button>
        <div className="flex items-center gap-1">
          <button
            className={`w-9 h-9 flex items-center justify-center shrink-0 rounded-[10px] border touch-none transition-[background-color,border-color,color,box-shadow,transform] duration-150 text-[1.1rem] tracking-[-1.5px] pb-[3px] pl-[1.5px] ${dragHandleStyles[block.kind]}`}
            type="button"
            aria-label={`Reorder ${title}`}
            {...listeners}
            {...attributes}
          >
            <span aria-hidden="true">⋮⋮</span>
          </button>
          <button
            className="w-9 h-9 inline-grid place-items-center rounded-[10px] text-rose-100 bg-rose-950 border border-rose-800 transition-[background-color,border-color,color,box-shadow,transform] duration-150 hover:bg-rose-900 hover:border-rose-700 shadow-sm text-[1rem]"
            type="button"
            aria-label={`Remove ${title}`}
            onClick={() => {
              setRemoveModalOpen(true);
            }}
          >
            ×
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={isRemoveModalOpen}
        title="Remove Module"
        message={`Are you sure you want to remove ${title} from the blueprint?`}
        confirmText="Remove"
        confirmTone="danger"
        onConfirm={() => {
          setRemoveModalOpen(false);
          onRemove(block.id);
        }}
        onCancel={() => setRemoveModalOpen(false)}
      />
    </article>
  );
});
