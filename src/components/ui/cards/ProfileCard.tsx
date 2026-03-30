import { memo } from "react";
import type { AgentProfile } from "../../../types";

interface ProfileCardProps {
  profile: AgentProfile;
  selected: boolean;
  onSelect: () => void;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  selected,
  onSelect,
}: ProfileCardProps) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        width: "100%",
        textAlign: "left",
        padding: "0.65rem 0.9rem",
        marginBottom: "0.42rem",
        background: selected ? "rgba(124,106,247,0.1)" : "var(--surface2)",
        border: `1px solid ${
          selected ? "rgba(124,106,247,0.42)" : "var(--border)"
        }`,
        borderRadius: "var(--r-md)",
        transition: "background 0.12s, border-color 0.12s",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        fontFamily: "var(--font-mono)",
      }}
    >
      {selected && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 3,
            background: "linear-gradient(180deg, var(--accent), var(--rose))",
          }}
        />
      )}
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontWeight: 700,
          fontSize: "0.81rem",
          color: selected ? "#c4bbff" : "var(--text)",
          marginBottom: "0.18rem",
        }}
      >
        {profile.name}
      </div>
      <div
        style={{
          fontSize: "0.68rem",
          color: "var(--muted)",
          lineHeight: 1.45,
        }}
      >
        {profile.description}
      </div>
    </button>
  );
});
