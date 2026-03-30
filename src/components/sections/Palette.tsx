import type { Skill, Layer, AgentProfile, DraftState } from "../../types";
import { CATEGORY_COLOR, LAYER_TYPE_COLOR } from "../../constants/colors";
import { ColLabel } from "../ui/ColLabel";
import { FieldLabel } from "../ui/FieldLabel";
import { ProfileCard } from "../ui/ProfileCard";
import { DraggableCard } from "../ui/cards/DraggableCard";
import { SkeletonList } from "../ui/SkeletonList";
import { EmptyNote } from "../ui/EmptyNote";
import type { DragItem } from "../../types";

interface PaletteProps {
  loading: boolean;
  data: {
    agentProfiles: AgentProfile[];
    skills: Skill[];
    layers: Layer[];
  } | null;
  draft: DraftState;
  availableSkills: Skill[];
  availableLayers: Layer[];
  onSelectProfile: (id: string) => void;
  onAddSkill: (id: string) => void;
  onAddLayer: (id: string) => void;
  onDragStart: (item: DragItem) => void;
}

export function Palette({
  loading,
  data,
  draft,
  availableSkills,
  availableLayers,
  onSelectProfile,
  onAddSkill,
  onAddLayer,
  onDragStart,
}: PaletteProps) {
  return (
    <section
      aria-label="Component palette"
      style={{
        background: "var(--surface)",
        padding: "1.4rem",
        overflowY: "auto",
      }}
    >
      <ColLabel index="01" title="palette" />

      {/* Profiles */}
      <div style={{ marginBottom: "2rem" }}>
        <FieldLabel>Base Profile</FieldLabel>
        {loading ? (
          <SkeletonList count={4} />
        ) : (
          data?.agentProfiles.map((p) => (
            <ProfileCard
              key={p.id}
              profile={p}
              selected={draft.profileId === p.id}
              onSelect={() => onSelectProfile(p.id)}
            />
          ))
        )}
      </div>

      {/* Skills */}
      <div style={{ marginBottom: "2rem" }}>
        <FieldLabel>
          Skills &nbsp;
          <span
            style={{
              padding: "0.1rem 0.42rem",
              background: "var(--surface3)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              fontSize: "0.6rem",
              color: "var(--muted)",
            }}
          >
            {availableSkills.length} left
          </span>
        </FieldLabel>
        {availableSkills.map((s) => (
          <DraggableCard
            key={s.id}
            id={s.id}
            label={s.name}
            tag={s.category}
            color={CATEGORY_COLOR[s.category] ?? "#6b6b85"}
            kind="skill"
            onDragStart={onDragStart}
            onAdd={onAddSkill}
          />
        ))}
        {!loading && availableSkills.length === 0 && (
          <EmptyNote>All skills added ✓</EmptyNote>
        )}
      </div>

      {/* Layers */}
      <div>
        <FieldLabel>
          Personality Layers &nbsp;
          <span
            style={{
              padding: "0.1rem 0.42rem",
              background: "var(--surface3)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              fontSize: "0.6rem",
              color: "var(--muted)",
            }}
          >
            {availableLayers.length} left
          </span>
        </FieldLabel>
        {availableLayers.map((l) => (
          <DraggableCard
            key={l.id}
            id={l.id}
            label={l.name}
            tag={l.type}
            color={LAYER_TYPE_COLOR[l.type] ?? "#6b6b85"}
            kind="layer"
            onDragStart={onDragStart}
            onAdd={onAddLayer}
          />
        ))}
        {!loading && availableLayers.length === 0 && (
          <EmptyNote>All layers added ✓</EmptyNote>
        )}
      </div>
    </section>
  );
}
