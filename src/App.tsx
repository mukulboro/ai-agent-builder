import { useCallback, useMemo } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

import "./index.css";
import { BuilderCanvas } from "./features/builder/components/BuilderCanvas";
import { BuilderHeader } from "./features/builder/components/BuilderHeader";
import { ComponentLibrary } from "./features/builder/components/ComponentLibrary";
import { PreviewPanel } from "./features/builder/components/PreviewPanel";
import { SavedAgentsPanel } from "./features/builder/components/SavedAgentsPanel";
import { Toast } from "./features/builder/components/Toast";
import {
  BuilderProvider,
  useBuilderActions,
} from "./features/builder/state/BuilderContext";
import { useAgentCatalog } from "./features/builder/hooks/useAgentCatalog";
import type { BuilderBlock } from "./features/builder/types";

function BuilderWorkspace() {
  const { catalog, error, isLoading, reloadCatalog } = useAgentCatalog();
  const { addBlock, reorderBlocks, setActiveDragId } = useBuilderActions();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = useCallback(
    ({ active }: DragStartEvent) => {
      const block = active.data.current?.block as BuilderBlock | undefined;
      setActiveDragId(block?.id ?? null);
    },
    [setActiveDragId],
  );

  const handleDragEnd = useCallback(
    ({ active, over }: DragEndEvent) => {
      setActiveDragId(null);

      if (!over) {
        return;
      }

      const source = active.data.current?.source as
        | "library"
        | "canvas"
        | undefined;
      const block = active.data.current?.block as BuilderBlock | undefined;
      if (!source || !block) {
        return;
      }

      const overId = typeof over.id === "string" ? over.id : null;

      if (source === "library") {
        if (!overId) {
          return;
        }

        addBlock(
          block.kind,
          block.refId,
          overId === "builder-canvas" ? null : overId,
        );
        return;
      }

      if (source === "canvas" && overId && overId !== "builder-canvas") {
        reorderBlocks(block.id, overId);
      }
    },
    [addBlock, reorderBlocks, setActiveDragId],
  );

  const content = useMemo(() => {
    if (isLoading && !catalog) {
      return (
        <section
          className="flex flex-col items-center justify-center py-20 text-center gap-3"
          aria-live="polite"
        >
          <h2 className="text-xl font-bold tracking-tight">
            Loading builder catalog…
          </h2>
          <p className="text-text-soft text-sm">
            Pulling profiles, providers, skills, and behavior layers.
          </p>
        </section>
      );
    }

    if (error && !catalog) {
      return (
        <section
          className="flex flex-col items-center justify-center py-20 text-center gap-4"
          aria-live="polite"
        >
          <h2 className="text-xl font-bold tracking-tight text-danger">
            Catalog unavailable
          </h2>
          <p className="text-text-muted text-sm max-w-md">{error}</p>
          <button
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[13.6px] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-accent text-white shadow-[0_4px_16px_rgba(99,102,241,0.24)] hover:bg-accent-strong hover:shadow-[0_6px_20px_rgba(99,102,241,0.32)] hover:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed"
            onClick={reloadCatalog}
            type="button"
          >
            Retry
          </button>
        </section>
      );
    }

    if (!catalog) {
      return null;
    }

    return (
      <>
        {error ? (
          <div
            className="bg-surface-raised border border-border p-3 m-4 rounded-md text-sm text-text-muted text-center"
            aria-live="polite"
          >
            Showing the last successful catalog load. Reload failed with:{" "}
            {error}
          </div>
        ) : null}

        {/* Sidebar — Component Library */}
        <aside
          className="col-start-1 row-start-2 flex flex-col bg-bg-subtle border-r border-border overflow-y-auto max-h-[calc(100vh-57px)] sticky top-[57px]"
          aria-label="Component library"
        >
          <ComponentLibrary catalog={catalog} />
        </aside>

        {/* Main Content */}
        <main
          className="col-start-2 row-start-2 flex flex-col gap-5 py-5 px-6 pb-8 w-full max-w-[960px] mx-auto"
          id="builder-main"
        >
          <BuilderCanvas catalog={catalog} />
          <PreviewPanel catalog={catalog} />
          <SavedAgentsPanel catalog={catalog} />
        </main>
      </>
    );
  }, [catalog, error, isLoading, reloadCatalog]);

  return (
    <div className="grid grid-cols-[320px_1fr] grid-rows-[auto_1fr] min-h-screen bg-bg text-text-main">
      <Toast />
      <a
        className="absolute left-6 -top-[120px] px-4 py-2.5 rounded-sm bg-accent text-white z-50 no-underline font-semibold focus-visible:top-3 transition-[top]"
        href="#builder-main"
      >
        Skip to builder
      </a>

      <BuilderHeader isLoading={isLoading} onReload={reloadCatalog} />

      <DndContext
        collisionDetection={pointerWithin}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
        sensors={sensors}
      >
        {content}
      </DndContext>
    </div>
  );
}

function App() {
  return (
    <BuilderProvider>
      <BuilderWorkspace />
    </BuilderProvider>
  );
}

export default App;
