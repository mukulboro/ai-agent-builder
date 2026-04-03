import styled from 'styled-components'
import { Button } from './shared/Button'
import { Surface, SectionHint, SectionTitle } from './shared/Surface'
import type { AgentProfile, Layer, SavedAgent, Skill } from '../types/agent'

interface SavedAgentsSectionProps {
  agents: SavedAgent[]
  profileById: Map<string, AgentProfile>
  skillById: Map<string, Skill>
  layerById: Map<string, Layer>
  onLoad: (agent: SavedAgent) => void
  onDelete: (id: string) => void
  onClear: () => void
}

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.85rem;
  margin-top: 0.5rem;
  padding-top: 0.15rem;
`

const AgentCard = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.panelSolid};
  padding: 1rem;
  display: grid;
  gap: 0.6rem;
`

const Name = styled.h3`
  margin: 0;
`

const Meta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.85rem;
`

const Actions = styled.div`
  display: flex;
  gap: 0.45rem;
  margin-top: 0.2rem;
`

function resolveNames(ids: string[], dictionary: Map<string, { name: string }>): string {
  if (ids.length === 0) {
    return 'None'
  }

  return ids
    .map((id) => dictionary.get(id)?.name ?? id)
    .slice(0, 3)
    .join(', ')
}

export function SavedAgentsSection({
  agents,
  profileById,
  skillById,
  layerById,
  onLoad,
  onDelete,
  onClear,
}: SavedAgentsSectionProps) {
  if (agents.length === 0) {
    return null
  }

  return (
    <Surface>
      <HeaderRow>
        <div>
          <SectionTitle>Saved Agents</SectionTitle>
          <SectionHint>Load, compare, and iterate quickly.</SectionHint>
        </div>
        <Button type="button" $variant="danger" onClick={onClear}>
          Clear All
        </Button>
      </HeaderRow>

      <Grid>
        {agents.map((agent) => (
          <AgentCard key={agent.id}>
            <Name>{agent.name}</Name>
            <Meta>
              Profile: {profileById.get(agent.profileId)?.name ?? 'Unassigned'}
            </Meta>
            <Meta>Provider: {agent.provider || 'Unassigned'}</Meta>
            <Meta>Skills: {resolveNames(agent.skillIds, skillById)}</Meta>
            <Meta>Layers: {resolveNames(agent.layerIds, layerById)}</Meta>
            <Actions>
              <Button type="button" onClick={() => onLoad(agent)}>
                Load
              </Button>
              <Button type="button" $variant="neutral" onClick={() => onDelete(agent.id)}>
                Delete
              </Button>
            </Actions>
          </AgentCard>
        ))}
      </Grid>
    </Surface>
  )
}
