import { memo, useCallback } from "react";

interface ActiveCardProps {
  id: string;
  label: string;
  tag: string;
  color: string;
  onRemove: (id: string) => void;
}

export const ActiveCard = memo(function ActiveCard({
  id,
  label,
  tag,
  color,
  onRemove,
}: ActiveCardProps) {
  const handleRemove = useCallback(() => onRemove(id), [onRemove, id]);

  return (
    <div
      className="anim-in"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.52rem 0.65rem",
        marginBottom: "0.36rem",
        background: `${color}0d`,
        border: `1px solid ${color}2c`,
        borderRadius: "8px",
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
            background: `${color}20`,
            color,
            border: `1px solid ${color}40`,
            fontFamily: "var(--font-mono)",
          }}
        >
          {tag}
        </span>
      </div>
      <button
        onClick={handleRemove}
        aria-label={`Remove ${label}`}
        style={{
          width: 20,
          height: 20,
          borderRadius: "50%",
          flexShrink: 0,
          background: "rgba(247,106,138,0.08)",
          color: "var(--rose)",
          fontSize: "0.6rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(247,106,138,0.22)",
          cursor: "pointer",
          transition: "background 0.12s",
          fontFamily: "var(--font-mono)",
        }}
        onMouseEnter={(e) => {
          const el = e.target as HTMLButtonElement;
          el.style.background = "rgba(247,106,138,0.15)";
        }}
        onMouseLeave={(e) => {
          const el = e.target as HTMLButtonElement;
          el.style.background = "rgba(247,106,138,0.08)";
        }}
      >
        ✕
      </button>
    </div>
  );
});
