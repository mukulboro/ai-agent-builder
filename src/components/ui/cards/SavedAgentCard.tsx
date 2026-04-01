import { memo, useCallback } from "react";
import type { SavedAgent, AgentData } from "../../../types";
import { CATEGORY_COLOR } from "../../../constants/colors";

interface SavedAgentCardProps {
  agent: SavedAgent;
  data: AgentData | null;
  index: number;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (idx: number) => void;
}

export const SavedAgentCard = memo(function SavedAgentCard({
  agent,
  data,
  index,
  onLoad,
  onDelete,
}: SavedAgentCardProps) {
  const profile = data?.agentProfiles.find((p) => p.id === agent.profileId);

  const handleLoad = useCallback(() => onLoad(agent), [onLoad, agent]);
  const handleDelete = useCallback(() => onDelete(index), [onDelete, index]);

  return (
    <div
      className="anim-in"
      style={{
        padding: "0.875rem",
        borderRadius: "var(--r-md)",
        background: "var(--surface2)",
        border: "1px solid var(--border-hi)",
        minWidth: "185px",
        maxWidth: "225px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontWeight: 700,
          fontSize: "0.84rem",
          color: "#fff",
          marginBottom: "0.3rem",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {agent.name}
      </div>

      <div
        style={{
          fontSize: "0.66rem",
          color: "var(--muted)",
          marginBottom: "0.5rem",
          fontFamily: "var(--font-mono)",
        }}
      >
        {profile?.name ?? "—"} · {agent.provider || "no provider"}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.25rem",
          marginBottom: "0.7rem",
        }}
      >
        {(agent.skillIds ?? []).slice(0, 3).map((id) => {
          const skill = data?.skills.find((x) => x.id === id);
          if (!skill) return null;
          const color = CATEGORY_COLOR[skill.category] ?? "#6b6b85";
          return (
            <span
              key={id}
              style={{
                padding: "0.1rem 0.36rem",
                borderRadius: "4px",
                fontSize: "0.6rem",
                background: `${color}15`,
                color,
                border: `1px solid ${color}35`,
                fontFamily: "var(--font-mono)",
              }}
            >
              {skill.name}
            </span>
          );
        })}
        {(agent.skillIds?.length ?? 0) > 3 && (
          <span
            style={{
              fontSize: "0.6rem",
              color: "var(--muted)",
              alignSelf: "center",
              fontFamily: "var(--font-mono)",
            }}
          >
            +{(agent.skillIds?.length ?? 0) - 3}
          </span>
        )}
      </div>

      <div style={{ display: "flex", gap: "0.4rem" }}>
        <button
          onClick={handleLoad}
          aria-label={`Load ${agent.name}`}
          style={{
            flex: 1,
            padding: "0.36rem",
            background: "rgba(124,106,247,0.12)",
            color: "#c4bbff",
            border: "1px solid rgba(124,106,247,0.28)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.68rem",
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
            transition: "background 0.12s",
          }}
          onMouseEnter={(e) => {
            const el = e.target as HTMLButtonElement;
            el.style.background = "rgba(124,106,247,0.25)";
          }}
          onMouseLeave={(e) => {
            const el = e.target as HTMLButtonElement;
            el.style.background = "rgba(124,106,247,0.12)";
          }}
        >
          load
        </button>
        <button
          onClick={handleDelete}
          aria-label={`Delete ${agent.name}`}
          style={{
            padding: "0.36rem 0.55rem",
            background: "rgba(247,106,138,0.07)",
            color: "var(--rose)",
            border: "1px solid rgba(247,106,138,0.2)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.68rem",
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
            el.style.background = "rgba(247,106,138,0.07)";
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
});
