import { memo, useMemo } from "react";
import { DragOverlay, useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { useBuilderActions, useBuilderState } from "../state/BuilderContext";
import type { AgentCatalog, BuilderBlockKind } from "../types";
import { CanvasBlockCard } from "./CanvasBlockCard";

interface BuilderCanvasProps {
  catalog: AgentCatalog;
}

function getBlockDetails(
  catalog: AgentCatalog,
  kind: BuilderBlockKind,
  refId: string,
) {
  if (kind === "profile") {
    const profile = catalog.agentProfiles.find((item) => item.id === refId);
    return {
      title: profile?.name ?? "Unknown Profile",
      description: profile?.description ?? "Missing profile description.",
      meta: "Profile",
    };
  }

  if (kind === "provider") {
    const provider = catalog.providers.find((item) => item.id === refId);
    return {
      title: provider?.name ?? "Unknown Provider",
      description: provider?.description ?? "Missing provider description.",
      meta: provider?.tagline ?? "Provider",
    };
  }

  if (kind === "skill") {
    const skill = catalog.skills.find((item) => item.id === refId);
    return {
      title: skill?.name ?? "Unknown Skill",
      description: skill?.description ?? "Missing skill description.",
      meta: skill?.category ?? "Skill",
    };
  }

  const layer = catalog.layers.find((item) => item.id === refId);
  return {
    title: layer?.name ?? "Unknown Layer",
    description: layer?.description ?? "Missing layer description.",
    meta: layer?.type ?? "Layer",
  };
}

export const BuilderCanvas = memo(function BuilderCanvas({
  catalog,
}: BuilderCanvasProps) {
  const { activeDragId, draft, selectedBlockId } = useBuilderState();
  const { removeBlock, selectBlock } = useBuilderActions();
  const { isOver, setNodeRef } = useDroppable({
    id: "builder-canvas",
  });

  const activeBlock = useMemo(() => {
    if (!activeDragId) {
      return null;
    }

    const [kind, ...refParts] = activeDragId.split(":");
    const refId = refParts.join(":");
    if (!refId) {
      return null;
    }

    return {
      id: activeDragId,
      kind: kind as BuilderBlockKind,
      refId,
    };
  }, [activeDragId]);

  const orderedBlocks = useMemo(
    () =>
      draft.blocks.map((block) => ({
        block,
        ...getBlockDetails(catalog, block.kind, block.refId),
      })),
    [catalog, draft.blocks],
  );

  return (
    <section className="grid gap-3.5" aria-labelledby="canvas-heading">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="m-0 text-[0.68rem] font-bold tracking-wider uppercase">
            Canvas
          </p>
          <h2
            className="m-0 text-lg font-bold tracking-tight"
            id="canvas-heading"
          >
            Build the stack
          </h2>
        </div>
        <p className="text-sm text-text-soft max-w-[200px] text-right">
          Drag to reorder. Profile and provider stay singular.
        </p>
      </div>

      <div
        className={`min-h-[360px] p-3.5 rounded-2xl border-[1.5px] border-dashed transition-[background-color,border-color,box-shadow] duration-200 ease-out ${isOver ? "border-accent bg-accent-soft shadow-[0_0_24px_rgba(99,102,241,0.1)]" : "border-border-strong bg-surface"}`}
        ref={setNodeRef}
        role="list"
        aria-label="Agent blueprint"
      >
        {orderedBlocks.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center gap-2 h-full min-h-[300px]">
            <h3 className="m-0 text-base font-semibold text-text-main">
              Start with a profile.
            </h3>
            <p className="m-0 text-sm text-text-soft max-w-[280px]">
              Add a role, then layer in provider, skills, and behavior modules.
            </p>
          </div>
        ) : (
          <SortableContext
            items={draft.blocks.map((block) => block.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="grid gap-2.5">
              {orderedBlocks.map(({ block, description, meta, title }) => (
                <CanvasBlockCard
                  key={block.id}
                  block={block}
                  description={description}
                  isSelected={selectedBlockId === block.id}
                  meta={meta}
                  onRemove={removeBlock}
                  onSelect={selectBlock}
                  title={title}
                />
              ))}
            </div>
          </SortableContext>
        )}
      </div>

      <DragOverlay dropAnimation={null}>
        {activeBlock ? (
          <div className="grid gap-1 p-3.5 rounded-md bg-surface border border-border opacity-90 shadow-md">
            <p className="m-0 text-[0.68rem] font-bold tracking-wider uppercase text-text-muted">
              {
                getBlockDetails(catalog, activeBlock.kind, activeBlock.refId)
                  .meta
              }
            </p>
            <strong className="text-sm">
              {
                getBlockDetails(catalog, activeBlock.kind, activeBlock.refId)
                  .title
              }
            </strong>
          </div>
        ) : null}
      </DragOverlay>
    </section>
  );
});
