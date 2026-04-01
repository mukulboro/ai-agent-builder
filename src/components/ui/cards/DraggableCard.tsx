import { memo, useCallback } from "react";
import type { DragItem } from "../../../types";

interface DraggableCardProps {
  id: string;
  label: string;
  tag: string;
  color: string;
  kind: DragItem["kind"];
  onDragStart: (item: DragItem) => void;
  onAdd: (id: string) => void;
}

export const DraggableCard = memo(function DraggableCard({
  id,
  label,
  tag,
  color,
  kind,
  onDragStart,
  onAdd,
}: DraggableCardProps) {
  const handleDragStart = useCallback(
    (e: React.DragEvent) => {
      e.dataTransfer.effectAllowed = "copy";
      onDragStart({ kind, id });
    },
    [onDragStart, kind, id],
  );

  const handleAdd = useCallback(() => onAdd(id), [onAdd, id]);

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.52rem 0.65rem",
        marginBottom: "0.36rem",
        background: "var(--surface2)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        cursor: "grab",
        userSelect: "none",
        transition: "border-color 0.12s",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.45rem",
          minWidth: 0,
        }}
      >
        <span
          aria-hidden
          style={{
            color: "var(--muted)",
            fontSize: "0.65rem",
            flexShrink: 0,
          }}
        >
          ⠿
        </span>
        <span
          style={{
            fontSize: "0.76rem",
            color: "var(--text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
        <span
          style={{
            padding: "0.07rem 0.38rem",
            borderRadius: "4px",
            fontSize: "0.6rem",
            flexShrink: 0,
            background: `${color}18`,
            color,
            border: `1px solid ${color}35`,
            fontFamily: "var(--font-mono)",
          }}
        >
          {tag}
        </span>
      </div>
      <button
        onClick={handleAdd}
        aria-label={`Add ${label}`}
        style={{
          width: 21,
          height: 21,
          borderRadius: "50%",
          flexShrink: 0,
          background: "var(--surface3)",
          color: "var(--muted)",
          fontSize: "0.9rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid var(--border-hi)",
          transition: "background 0.12s, color 0.12s",
          cursor: "pointer",
          fontFamily: "var(--font-mono)",
        }}
        onMouseEnter={(e) => {
          const el = e.target as HTMLButtonElement;
          el.style.background = "var(--accent)";
          el.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          const el = e.target as HTMLButtonElement;
          el.style.background = "var(--surface3)";
          el.style.color = "var(--muted)";
        }}
      >
        +
      </button>
    </div>
  );
});
