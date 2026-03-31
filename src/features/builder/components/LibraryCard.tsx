import { memo } from "react";
import { useDraggable } from "@dnd-kit/core";

import type { BuilderBlockKind } from "../types";

interface LibraryCardProps {
  description: string;
  isSelected: boolean;
  kind: BuilderBlockKind;
  meta: string;
  refId: string;
  title: string;
  onAdd: (kind: BuilderBlockKind, refId: string) => void;
}

export const LibraryCard = memo(function LibraryCard({
  description,
  isSelected,
  kind,
  meta,
  refId,
  title,
  onAdd,
}: LibraryCardProps) {
  const blockId = `${kind}:${refId}`;
  const { attributes, isDragging, listeners, setNodeRef } = useDraggable({
    id: `library:${blockId}`,
    data: {
      source: "library",
      block: {
        id: blockId,
        kind,
        refId,
      },
    },
  });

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

  const addButtonStyles: Record<BuilderBlockKind, string> = {
    profile:
      "bg-blue-950 text-blue-100 border-blue-800 shadow-sm hover:bg-blue-900 hover:border-blue-700",
    provider:
      "bg-yellow-950 text-yellow-100 border-yellow-800 shadow-sm hover:bg-yellow-900 hover:border-yellow-700",
    skill:
      "bg-emerald-950 text-emerald-100 border-emerald-800 shadow-sm hover:bg-emerald-900 hover:border-emerald-700",
    layer:
      "bg-violet-950 text-violet-100 border-violet-800 shadow-sm hover:bg-violet-900 hover:border-violet-700",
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
      className={`grid gap-2 p-3 rounded-md bg-surface border border-border border-l-[3px] transition-[background-color,border-color,box-shadow,opacity] duration-180 hover:bg-surface-raised hover:border-r-border-strong hover:border-y-border-strong hover:shadow-sm cursor-default ${borderColors[kind]} ${isSelected ? "border-y-border-glow border-r-border-glow bg-accent-soft hover:bg-accent-soft hover:border-y-border-glow hover:border-r-border-glow" : ""} ${isDragging ? "opacity-50" : ""}`}
      ref={setNodeRef}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p
            className={`m-0 text-[0.68rem] font-bold tracking-wider uppercase ${metaColors[kind]}`}
          >
            {meta}
          </p>
          <h3 className="m-0 text-[0.88rem] font-semibold leading-[1.3] text-text-main line-clamp-1">
            {title}
          </h3>
        </div>
        <button
          className={`w-9 h-9 flex items-center justify-center shrink-0 rounded-sm border touch-none transition-[background-color,border-color,color,box-shadow,transform] duration-150 text-[1.1rem] tracking-[-1.5px] pb-[3px] pl-[1.5px] ${dragHandleStyles[kind]}`}
          type="button"
          aria-label={`Drag ${title}`}
          {...listeners}
          {...attributes}
        >
          <span aria-hidden="true">⋮⋮</span>
        </button>
      </div>

      <p className="m-0 text-text-soft text-[0.8rem] leading-[1.45] line-clamp-2">
        {description}
      </p>

      <div className="flex items-center justify-between gap-2">
        <span className="text-[0.75rem] text-text-soft font-medium">
          {isSelected ? "✓ Added" : "Available"}
        </span>
        <button
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[0.85rem] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out border hover:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed ${addButtonStyles[kind]}`}
          onClick={() => onAdd(kind, refId)}
          type="button"
          disabled={isSelected}
        >
          {isSelected ? "Added" : "Add"}
        </button>
      </div>
    </article>
  );
});
