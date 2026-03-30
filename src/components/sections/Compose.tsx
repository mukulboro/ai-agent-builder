import type { Skill, Layer, DraftState, DragOverZone } from "../../types";
import { PROVIDERS } from "../../constants/providers";
import { CATEGORY_COLOR, LAYER_TYPE_COLOR } from "../../constants/colors";
import { ColLabel } from "../ui/ColLabel";
import { FieldLabel } from "../ui/FieldLabel";
import { DropZone } from "../ui/DropZone";
import { ActiveCard } from "../ui/cards/ActiveCard";

interface ComposeProps {
  draft: DraftState;
  chosenSkills: Skill[];
  chosenLayers: Layer[];
  dragOver: DragOverZone;
  onSetProvider: (provider: string) => void;
  onDragOverSkills: React.DragEventHandler;
  onDragOverLayers: React.DragEventHandler;
  onDragLeave: React.DragEventHandler;
  onDropSkills: React.DragEventHandler;
  onDropLayers: React.DragEventHandler;
  onRemoveSkill: (id: string) => void;
  onRemoveLayer: (id: string) => void;
}

export function Compose({
  draft,
  chosenSkills,
  chosenLayers,
  dragOver,
  onSetProvider,
  onDragOverSkills,
  onDragOverLayers,
  onDragLeave,
  onDropSkills,
  onDropLayers,
  onRemoveSkill,
  onRemoveLayer,
}: ComposeProps) {
  return (
    <section
      aria-label="Agent composition"
      style={{
        background: "var(--surface)",
        padding: "1.4rem",
        overflowY: "auto",
      }}
    >
      <ColLabel index="02" title="compose" />

      {/* Provider pills */}
      <div style={{ marginBottom: "1.75rem" }}>
        <FieldLabel>AI Provider</FieldLabel>
        <div
          role="group"
          aria-label="Select AI provider"
          style={{ display: "flex", gap: "0.38rem", flexWrap: "wrap" }}
        >
          {PROVIDERS.map((p) => (
            <button
              key={p}
              onClick={() => onSetProvider(p)}
              aria-pressed={draft.provider === p}
              style={{
                padding: "0.36rem 0.82rem",
                borderRadius: "var(--r-sm)",
                fontSize: "0.72rem",
                border: `1px solid ${
                  draft.provider === p ? "var(--accent)" : "var(--border-hi)"
                }`,
                background:
                  draft.provider === p
                    ? "rgba(124,106,247,0.14)"
                    : "var(--surface2)",
                color: draft.provider === p ? "#c4bbff" : "var(--muted)",
                transition: "all 0.12s",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <DropZone
        label="Skills"
        isOver={dragOver === "skills"}
        onDragOver={onDragOverSkills}
        onDragLeave={onDragLeave}
        onDrop={onDropSkills}
        isEmpty={chosenSkills.length === 0}
        hint="drag from palette, or tap +"
      >
        {chosenSkills.map((s) => (
          <ActiveCard
            key={s.id}
            id={s.id}
            label={s.name}
            tag={s.category}
            color={CATEGORY_COLOR[s.category] ?? "#6b6b85"}
            onRemove={onRemoveSkill}
          />
        ))}
      </DropZone>

      <DropZone
        label="Personality Layers"
        isOver={dragOver === "layers"}
        onDragOver={onDragOverLayers}
        onDragLeave={onDragLeave}
        onDrop={onDropLayers}
        isEmpty={chosenLayers.length === 0}
        hint="drag from palette, or tap +"
      >
        {chosenLayers.map((l) => (
          <ActiveCard
            key={l.id}
            id={l.id}
            label={l.name}
            tag={l.type}
            color={LAYER_TYPE_COLOR[l.type] ?? "#6b6b85"}
            onRemove={onRemoveLayer}
          />
        ))}
      </DropZone>
    </section>
  );
}
