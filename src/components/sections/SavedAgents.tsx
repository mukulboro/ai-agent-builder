import type { SavedAgent, AgentData } from "../../types";
import { ColLabel } from "../ui/ColLabel";
import { SavedAgentCard } from "../ui/cards/SavedAgentCard";

interface SavedAgentsProps {
  savedAgents: SavedAgent[];
  data: AgentData | null;
  onLoadAgent: (agent: SavedAgent) => void;
  onDeleteAgent: (idx: number) => void;
  onClearAll: () => void;
}

export function SavedAgents({
  savedAgents,
  data,
  onLoadAgent,
  onDeleteAgent,
  onClearAll,
}: SavedAgentsProps) {
  return (
    <div
      style={{
        gridColumn: "1 / 4",
        background: "var(--surface)",
        padding: "1.1rem 1.4rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.875rem",
        }}
      >
        <ColLabel
          index="↓"
          title="saved"
          badge={String(savedAgents.length)}
          style={{ marginBottom: 0 }}
        />
        <button
          onClick={onClearAll}
          aria-label="Clear all saved agents"
          style={{
            padding: "0.3rem 0.7rem",
            background: "rgba(247,106,138,0.07)",
            color: "var(--rose)",
            border: "1px solid rgba(247,106,138,0.2)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.68rem",
            cursor: "pointer",
            fontFamily: "var(--font-mono)",
          }}
        >
          clear all
        </button>
      </div>
      <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
        {savedAgents.map((agent, idx) => (
          <SavedAgentCard
            key={`${agent.name}-${idx}`}
            agent={agent}
            data={data}
            index={idx}
            onLoad={onLoadAgent}
            onDelete={onDeleteAgent}
          />
        ))}
      </div>
    </div>
  );
}
