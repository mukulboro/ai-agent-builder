import { memo, type ReactNode } from "react";
import { FieldLabel } from "./FieldLabel";

interface DropZoneProps {
  label: string;
  isOver: boolean;
  onDragOver: React.DragEventHandler;
  onDragLeave: React.DragEventHandler;
  onDrop: React.DragEventHandler;
  isEmpty: boolean;
  hint: string;
  children: ReactNode;
}

export const DropZone = memo(function DropZone({
  label,
  isOver,
  onDragOver,
  onDragLeave,
  onDrop,
  isEmpty,
  hint,
  children,
}: DropZoneProps) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <FieldLabel>{label}</FieldLabel>
      <div
        role="region"
        aria-label={`${label} drop zone`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{
          minHeight: 88,
          padding: "0.65rem",
          background: isOver ? "rgba(124,106,247,0.07)" : "var(--surface2)",
          border: `1.5px dashed ${
            isOver ? "var(--accent)" : "var(--border-hi)"
          }`,
          borderRadius: "var(--r-md)",
          transition: "background 0.12s, border-color 0.12s",
        }}
      >
        {isEmpty ? (
          <p
            style={{
              fontSize: "0.68rem",
              color: "var(--muted)",
              textAlign: "center",
              padding: "0.6rem 0",
              fontStyle: "italic",
              fontFamily: "var(--font-mono)",
            }}
          >
            {hint}
          </p>
        ) : (
          children
        )}
      </div>
    </div>
  );
});
