import styled from 'styled-components'
import { DraggableSourceItem } from './dnd/DraggableSourceItem'
import { Surface, SectionHint, SectionTitle } from './shared/Surface'
import type {
  AgentDraft,
  AgentProfile,
  Layer,
  ProviderOption,
  Skill,
} from '../types/agent'

interface PaletteColumnProps {
  draft: AgentDraft
  profiles: AgentProfile[]
  skills: Skill[]
  layers: Layer[]
  providers: ProviderOption[]
  onSetProfile: (id: string) => void
  onAddSkill: (id: string) => void
  onAddLayer: (id: string) => void
  onSetProvider: (id: string) => void
}

const PaletteLayout = styled.div`
  display: grid;
  gap: 1rem;
`

const ItemGrid = styled.div`
  display: grid;
  gap: 0.55rem;
  margin-top: 0.45rem;
  max-height: 265px;
  overflow: auto;
  padding-top: 0.2rem;
  padding-right: 0.35rem;
`

export function PaletteColumn({
  draft,
  profiles,
  skills,
  layers,
  providers,
  onSetProfile,
  onAddSkill,
  onAddLayer,
  onSetProvider,
}: PaletteColumnProps) {
  return (
    <PaletteLayout>
      <Surface>
        <SectionTitle>Agent Palette</SectionTitle>
        <SectionHint>Drag cards into the builder zone or click to add.</SectionHint>
      </Surface>

      <Surface>
        <SectionTitle>Profiles</SectionTitle>
        <SectionHint>One profile at a time.</SectionHint>
        <ItemGrid>
          {profiles.map((profile) => (
            <DraggableSourceItem
              key={profile.id}
              type="profile"
              itemId={profile.id}
              title={profile.name}
              subtitle={profile.description}
              selected={draft.profileId === profile.id}
              onClick={() => onSetProfile(profile.id)}
            />
          ))}
        </ItemGrid>
      </Surface>

      <Surface>
        <SectionTitle>Skills</SectionTitle>
        <SectionHint>Stack practical capabilities.</SectionHint>
        <ItemGrid>
          {skills.map((skill) => (
            <DraggableSourceItem
              key={skill.id}
              type="skill"
              itemId={skill.id}
              title={skill.name}
              subtitle={skill.category}
              selected={draft.skillIds.includes(skill.id)}
              onClick={() => onAddSkill(skill.id)}
            />
          ))}
        </ItemGrid>
      </Surface>

      <Surface>
        <SectionTitle>Personality Layers</SectionTitle>
        <SectionHint>Blend voice, reasoning, and context.</SectionHint>
        <ItemGrid>
          {layers.map((layer) => (
            <DraggableSourceItem
              key={layer.id}
              type="layer"
              itemId={layer.id}
              title={layer.name}
              subtitle={layer.type}
              selected={draft.layerIds.includes(layer.id)}
              onClick={() => onAddLayer(layer.id)}
            />
          ))}
        </ItemGrid>
      </Surface>

      <Surface>
        <SectionTitle>Model Provider</SectionTitle>
        <SectionHint>Choose one provider.</SectionHint>
        <ItemGrid>
          {providers.map((provider) => (
            <DraggableSourceItem
              key={provider.id}
              type="provider"
              itemId={provider.id}
              title={provider.label}
              subtitle="Provider"
              selected={draft.provider === provider.id}
              onClick={() => onSetProvider(provider.id)}
            />
          ))}
        </ItemGrid>
      </Surface>
    </PaletteLayout>
  )
}
