import type {
  AgentProfile,
  Skill,
  Layer,
  DraftState,
  SavedAgent,
} from "../../types";
import { CATEGORY_COLOR, LAYER_TYPE_COLOR } from "../../constants/colors";
import { ColLabel } from "../ui/ColLabel";
import { FieldLabel } from "../ui/FieldLabel";
import { AgentAvatar } from "../ui/AgentAvatar";
import { TagGroup } from "../ui/TagGroup";

interface PreviewProps {
  draft: DraftState;
  activeProfile: AgentProfile | undefined;
  chosenSkills: Skill[];
  chosenLayers: Layer[];
  onSetName: (name: string) => void;
  onSaveAgent: (agent: SavedAgent) => void;
}

export function Preview({
  draft,
  activeProfile,
  chosenSkills,
  chosenLayers,
  onSetName,
  onSaveAgent,
}: PreviewProps) {
  const handleSave = () => {
    if (!draft.agentName.trim()) return;
    const agent: SavedAgent = {
      name: draft.agentName.trim(),
      profileId: draft.profileId,
      skillIds: draft.skillIds,
      layerIds: draft.layerIds,
      provider: draft.provider,
    };
    onSaveAgent(agent);
    onSetName("");
  };

  return (
    <section
      aria-label="Agent preview and save"
      style={{
        background: "var(--surface)",
        padding: "1.4rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.875rem",
      }}
    >
      <ColLabel index="03" title="preview" />

      {/* Live preview */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          background: "var(--surface2)",
          border: "1px solid var(--border-hi)",
          borderRadius: "var(--r-md)",
          padding: "1.1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
            paddingBottom: "0.875rem",
            marginBottom: "0.875rem",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <AgentAvatar active={!!activeProfile} />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: "var(--font-head)",
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "#fff",
                marginBottom: "0.12rem",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {draft.agentName || activeProfile?.name || "unnamed agent"}
            </div>
            <div
              style={{
                fontSize: "0.67rem",
                color: "var(--muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {draft.provider || "no provider"} &middot; {chosenSkills.length}{" "}
              skills &middot; {chosenLayers.length} layers
            </div>
          </div>
        </div>

        {activeProfile && (
          <p
            style={{
              fontSize: "0.73rem",
              color: "var(--muted)",
              lineHeight: 1.65,
              marginBottom: "0.875rem",
            }}
          >
            {activeProfile.description}
          </p>
        )}

        <TagGroup
          label="Skills"
          items={chosenSkills}
          colorMap={CATEGORY_COLOR}
          colorKey="category"
        />
        <TagGroup
          label="Layers"
          items={chosenLayers}
          colorMap={LAYER_TYPE_COLOR}
          colorKey="type"
        />

        {!activeProfile &&
          chosenSkills.length === 0 &&
          chosenLayers.length === 0 && (
            <p
              style={{
                fontSize: "0.73rem",
                color: "var(--muted)",
                fontStyle: "italic",
              }}
            >
              Choose a profile and compose your agent to see a preview.
            </p>
          )}
      </div>

      {/* Save */}
      <div
        style={{
          flexShrink: 0,
          background: "var(--surface2)",
          border: "1px solid var(--border-hi)",
          borderRadius: "var(--r-md)",
          padding: "1rem 1.1rem",
        }}
      >
        <FieldLabel>Save Agent</FieldLabel>
        <div style={{ display: "flex", gap: "0.45rem" }}>
          <input
            type="text"
            placeholder="agent name…"
            value={draft.agentName}
            onChange={(e) => onSetName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            aria-label="Agent name"
            style={{
              flex: 1,
              padding: "0.48rem 0.65rem",
              background: "var(--surface3)",
              border: "1px solid var(--border-hi)",
              borderRadius: "var(--r-sm)",
              fontSize: "0.76rem",
              color: "var(--text)",
              fontFamily: "var(--font-mono)",
            }}
          />
          <button
            onClick={handleSave}
            disabled={!draft.agentName.trim()}
            aria-label="Save agent"
            style={{
              padding: "0.48rem 0.95rem",
              background: draft.agentName.trim()
                ? "var(--accent)"
                : "var(--surface3)",
              color: draft.agentName.trim() ? "#fff" : "var(--muted)",
              borderRadius: "var(--r-sm)",
              fontSize: "0.74rem",
              transition: "background 0.15s, color 0.15s",
              cursor: draft.agentName.trim() ? "pointer" : "not-allowed",
              border: "none",
              fontFamily: "var(--font-mono)",
            }}
          >
            save
          </button>
        </div>
      </div>
    </section>
  );
}
