import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import styled from 'styled-components'
import { DropZone } from './dnd/DropZone'
import { SortableSelectionItem } from './dnd/SortableSelectionItem'
import { Button } from './shared/Button'
import { Surface, SectionHint, SectionTitle } from './shared/Surface'
import { TextInput } from './shared/TextInput'
import type { AgentDraft, AgentProfile, Layer, Skill } from '../types/agent'

interface BuilderCanvasProps {
  draft: AgentDraft
  selectedProfile: AgentProfile | null
  selectedSkills: Skill[]
  selectedLayers: Layer[]
  providerLabel: string
  onNameChange: (name: string) => void
  onRemoveSkill: (id: string) => void
  onRemoveLayer: (id: string) => void
  onSave: () => void
  onClearProfile: () => void
  onClearProvider: () => void
}

const CanvasLayout = styled.div`
  display: grid;
  gap: 1rem;
`

const Zones = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

const Placeholder = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.mutedText};
`

const VerticalList = styled.div`
  display: grid;
  gap: 0.6rem;
`

const StaticCard = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.panelSolid};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.72rem;
  display: grid;
  gap: 0.5rem;
`

const CardTitle = styled.p`
  margin: 0;
  font-weight: 700;
`

const CardSubtitle = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.85rem;
`

const StickyBar = styled.div`
  display: grid;
  gap: 0.7rem;
`

const InlineRow = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
`

const FieldLabel = styled.label`
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.mutedText};
`

export function BuilderCanvas({
  draft,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  providerLabel,
  onNameChange,
  onRemoveSkill,
  onRemoveLayer,
  onSave,
  onClearProfile,
  onClearProvider,
}: BuilderCanvasProps) {
  return (
    <CanvasLayout>
      <Surface>
        <SectionTitle>Builder Canvas</SectionTitle>
        <SectionHint>
          Drop profile, skills, layers, and provider here to compose your agent.
        </SectionHint>
      </Surface>

      <Zones>
        <DropZone
          id="zone-profile"
          title="Base Profile"
          hint="Drop one profile card here"
        >
          {selectedProfile ? (
            <VerticalList>
              <StaticCard>
                <CardTitle>{selectedProfile.name}</CardTitle>
                <CardSubtitle>{selectedProfile.description}</CardSubtitle>
                <div>
                  <Button
                    type="button"
                    $variant="neutral"
                    onClick={onClearProfile}
                    aria-label={`Remove profile ${selectedProfile.name}`}
                  >
                    Remove
                  </Button>
                </div>
              </StaticCard>
            </VerticalList>
          ) : (
            <Placeholder>No profile selected.</Placeholder>
          )}
        </DropZone>

        <DropZone
          id="zone-provider"
          title="Provider"
          hint="Drop one provider card here"
        >
          {providerLabel ? (
            <VerticalList>
              <StaticCard>
                <CardTitle>{providerLabel}</CardTitle>
                <CardSubtitle>Inference provider</CardSubtitle>
                <div>
                  <Button
                    type="button"
                    $variant="neutral"
                    onClick={onClearProvider}
                    aria-label={`Remove provider ${providerLabel}`}
                  >
                    Remove
                  </Button>
                </div>
              </StaticCard>
            </VerticalList>
          ) : (
            <Placeholder>No provider selected.</Placeholder>
          )}
        </DropZone>

        <DropZone
          id="zone-skills"
          title="Skills"
          hint="Drop skill cards and drag to reorder"
        >
          {selectedSkills.length > 0 ? (
            <SortableContext
              items={selectedSkills.map((skill) => `skill-${skill.id}`)}
              strategy={verticalListSortingStrategy}
            >
              <VerticalList>
                {selectedSkills.map((skill) => (
                  <SortableSelectionItem
                    key={skill.id}
                    type="skill"
                    itemId={skill.id}
                    title={skill.name}
                    subtitle={skill.description}
                    onRemove={() => onRemoveSkill(skill.id)}
                  />
                ))}
              </VerticalList>
            </SortableContext>
          ) : (
            <Placeholder>No skills selected.</Placeholder>
          )}
        </DropZone>

        <DropZone
          id="zone-layers"
          title="Personality Layers"
          hint="Drop layers and tune behavior order"
        >
          {selectedLayers.length > 0 ? (
            <SortableContext
              items={selectedLayers.map((layer) => `layer-${layer.id}`)}
              strategy={verticalListSortingStrategy}
            >
              <VerticalList>
                {selectedLayers.map((layer) => (
                  <SortableSelectionItem
                    key={layer.id}
                    type="layer"
                    itemId={layer.id}
                    title={layer.name}
                    subtitle={layer.description}
                    onRemove={() => onRemoveLayer(layer.id)}
                  />
                ))}
              </VerticalList>
            </SortableContext>
          ) : (
            <Placeholder>No layers selected.</Placeholder>
          )}
        </DropZone>
      </Zones>

      <Surface>
        <StickyBar>
          <SectionTitle>Save Configuration</SectionTitle>
          <FieldLabel htmlFor="agent-name-input">Agent name</FieldLabel>
          <InlineRow>
            <TextInput
              id="agent-name-input"
              value={draft.name}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="Give your agent a name"
            />
            <Button type="button" onClick={onSave}>
              Save Agent
            </Button>
          </InlineRow>
        </StickyBar>
      </Surface>
    </CanvasLayout>
  )
}
