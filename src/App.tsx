import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  type DragEndEvent,
  type DragStartEvent,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styled from 'styled-components'
import { BuilderCanvas } from './components/BuilderCanvas'
import { AppFooter } from './components/layout/AppFooter'
import { AppHeader } from './components/layout/AppHeader'
import { PaletteColumn } from './components/PaletteColumn'
import { SavedAgentsSection } from './components/SavedAgentsSection'
import { Button } from './components/shared/Button'
import { PopConfirmDialog } from './components/shared/PopConfirmDialog'
import { Surface } from './components/shared/Surface'
import { AI_PROVIDERS } from './constants/providers'
import { useAgentData } from './hooks/useAgentData'
import { useLocalStorageState } from './hooks/useLocalStorageState'
import { useSessionTimer } from './hooks/useSessionTimer'
import type {
  AgentDraft,
  AgentProfile,
  DragMeta,
  Layer,
  SavedAgent,
  Skill,
} from './types/agent'

const initialDraft: AgentDraft = {
  name: '',
  profileId: '',
  skillIds: [],
  layerIds: [],
  provider: '',
}

const EMPTY_PROFILES: AgentProfile[] = []
const EMPTY_SKILLS: Skill[] = []
const EMPTY_LAYERS: Layer[] = []

const Shell = styled.div`
  min-height: 100vh;
  padding: 1.2rem;
`

const Header = styled.header`
  margin: 0 auto 1rem;
  width: min(1200px, 100%);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
  padding: 0.55rem 0.25rem 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: flex-start;
  }
`

const HelperStrip = styled.div`
  margin: 0 auto 0.8rem;
  width: min(1200px, 100%);
  padding: 0 0.25rem;
  display: grid;
  gap: 0.18rem;
`

const HelperTitle = styled.h1`
  margin: 0 0 0.2rem;
  font-family: 'Sora', 'Manrope', sans-serif;
  font-size: clamp(1.15rem, 2.1vw, 1.45rem);
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.text};
`

const HelperPrimary = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.94rem;
`

const HelperSecondary = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.mutedText};
  font-size: 0.84rem;
`

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
`

const MainGrid = styled.main`
  margin: 0 auto;
  width: min(1200px, 100%);
  display: grid;
  grid-template-columns: minmax(280px, 360px) 1fr;
  gap: 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

const RightColumn = styled.div`
  display: grid;
  gap: 1rem;
`

const Status = styled.p<{ $error?: boolean }>`
  margin: 0;
  font-size: 0.92rem;
  color: ${({ theme, $error }) => ($error ? theme.colors.danger : theme.colors.mutedText)};
`

const OverlayCard = styled.div`
  padding: 0.7rem 0.85rem;
  background: ${({ theme }) => theme.colors.panelSolid};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.md};
  font-weight: 700;
`

const LiveRegion = styled.p`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
`

function isDragMeta(value: unknown): value is DragMeta {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Partial<DragMeta>
  return (
    typeof candidate.itemId === 'string' &&
    typeof candidate.type === 'string' &&
    typeof candidate.origin === 'string'
  )
}

function formatSession(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined
}

type ConfirmState = {
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  showCancel?: boolean
  confirmVariant?: 'primary' | 'neutral' | 'danger'
  onConfirm: () => void
}

function App() {
  const { data, loading, error, refresh } = useAgentData()
  const sessionSeconds = useSessionTimer()
  const [draft, setDraft] = useState<AgentDraft>(initialDraft)
  const [savedAgents, setSavedAgents] = useLocalStorageState<SavedAgent[]>(
    'savedAgents',
    [],
  )
  const [activeDrag, setActiveDrag] = useState<DragMeta | null>(null)
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null)
  const [liveMessage, setLiveMessage] = useState(
    'Builder ready. Drag cards into the drop zones or use keyboard controls.',
  )

  const latestAgentNameRef = useRef(draft.name)

  useEffect(() => {
    latestAgentNameRef.current = draft.name
  }, [draft.name])

  useEffect(() => {
    const heartbeatId = window.setInterval(() => {
      const value = latestAgentNameRef.current.trim()
      const message = value
        ? `[Analytics] Editing draft: "${value}"`
        : '[Analytics] Editing unnamed draft'
      console.log(message)
    }, 8000)

    return () => window.clearInterval(heartbeatId)
  }, [])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const profiles = data?.agentProfiles ?? EMPTY_PROFILES
  const skills = data?.skills ?? EMPTY_SKILLS
  const layers = data?.layers ?? EMPTY_LAYERS

  const profileById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, profile])),
    [profiles],
  )
  const skillById = useMemo(
    () => new Map(skills.map((skill) => [skill.id, skill])),
    [skills],
  )
  const layerById = useMemo(
    () => new Map(layers.map((layer) => [layer.id, layer])),
    [layers],
  )

  const selectedProfile = draft.profileId ? profileById.get(draft.profileId) ?? null : null
  const selectedSkills = useMemo(
    () => draft.skillIds.map((id) => skillById.get(id)).filter(isDefined),
    [draft.skillIds, skillById],
  )
  const selectedLayers = useMemo(
    () => draft.layerIds.map((id) => layerById.get(id)).filter(isDefined),
    [draft.layerIds, layerById],
  )

  const labelFromMeta = useCallback(
    (meta: DragMeta) => {
      if (meta.type === 'profile') {
        return profileById.get(meta.itemId)?.name ?? meta.itemId
      }
      if (meta.type === 'skill') {
        return skillById.get(meta.itemId)?.name ?? meta.itemId
      }
      if (meta.type === 'layer') {
        return layerById.get(meta.itemId)?.name ?? meta.itemId
      }
      return meta.itemId
    },
    [layerById, profileById, skillById],
  )

  const setProfile = useCallback((profileId: string) => {
    setDraft((prev) => ({ ...prev, profileId }))
  }, [])

  const addSkill = useCallback((skillId: string) => {
    setDraft((prev) => {
      if (prev.skillIds.includes(skillId)) {
        return prev
      }

      return { ...prev, skillIds: [...prev.skillIds, skillId] }
    })
  }, [])

  const addLayer = useCallback((layerId: string) => {
    setDraft((prev) => {
      if (prev.layerIds.includes(layerId)) {
        return prev
      }

      return { ...prev, layerIds: [...prev.layerIds, layerId] }
    })
  }, [])

  const setProvider = useCallback((provider: string) => {
    setDraft((prev) => ({ ...prev, provider }))
  }, [])

  const removeSkill = useCallback((skillId: string) => {
    setDraft((prev) => ({
      ...prev,
      skillIds: prev.skillIds.filter((id) => id !== skillId),
    }))
  }, [])

  const removeLayer = useCallback((layerId: string) => {
    setDraft((prev) => ({
      ...prev,
      layerIds: prev.layerIds.filter((id) => id !== layerId),
    }))
  }, [])

  const clearProfile = useCallback(() => {
    setDraft((prev) => ({ ...prev, profileId: '' }))
  }, [])

  const clearProvider = useCallback(() => {
    setDraft((prev) => ({ ...prev, provider: '' }))
  }, [])

  const openNotice = useCallback((title: string, description: string) => {
    setConfirmState({
      title,
      description,
      confirmLabel: 'OK',
      showCancel: false,
      confirmVariant: 'neutral',
      onConfirm: () => setConfirmState(null),
    })
  }, [])

  const saveAgent = useCallback(() => {
    const trimmedName = draft.name.trim()
    if (!trimmedName) {
      openNotice('Validation', 'Please provide a name before saving.')
      setLiveMessage('Please provide a name before saving.')
      return
    }

    const newAgent: SavedAgent = {
      ...draft,
      name: trimmedName,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }

    setSavedAgents((prev) => [newAgent, ...prev])
    setDraft((prev) => ({ ...prev, name: '' }))
    openNotice('Agent saved', `${newAgent.name} has been saved.`)
    setLiveMessage(`Saved ${newAgent.name}.`)
  }, [draft, openNotice, setSavedAgents])

  const loadAgent = useCallback((agent: SavedAgent) => {
    setDraft({
      name: agent.name,
      profileId: agent.profileId,
      skillIds: [...agent.skillIds],
      layerIds: [...agent.layerIds],
      provider: agent.provider,
    })
  }, [])

  const deleteAgent = useCallback(
    (agentId: string) => {
      const targetAgent = savedAgents.find((agent) => agent.id === agentId)
      setConfirmState({
        title: 'Delete saved agent?',
        description: `This will remove ${targetAgent?.name ?? 'this agent'} from saved agents.`,
        confirmLabel: 'Delete',
        confirmVariant: 'danger',
        onConfirm: () => {
          setSavedAgents((prev) => prev.filter((agent) => agent.id !== agentId))
          openNotice('Agent deleted', 'Saved agent deleted.')
          setLiveMessage('Saved agent deleted.')
        },
      })
    },
    [openNotice, savedAgents, setSavedAgents],
  )

  const clearAllAgents = useCallback(() => {
    setConfirmState({
      title: 'Clear all saved agents?',
      description: 'This action cannot be undone.',
      confirmLabel: 'Clear All',
      confirmVariant: 'danger',
      onConfirm: () => {
        setSavedAgents([])
        openNotice('Cleared', 'All saved agents cleared.')
        setLiveMessage('All saved agents cleared.')
      },
    })
  }, [openNotice, setSavedAgents])

  const dropInZone = useCallback(
    (meta: DragMeta, zoneId: string) => {
      const itemLabel = labelFromMeta(meta)
      if (zoneId === 'zone-profile' && meta.type === 'profile') {
        setProfile(meta.itemId)
        setLiveMessage(`Added ${itemLabel} to Base Profile.`)
        return
      }

      if (zoneId === 'zone-provider' && meta.type === 'provider') {
        setProvider(meta.itemId)
        setLiveMessage(`Set provider to ${itemLabel}.`)
        return
      }

      if (zoneId === 'zone-skills' && meta.type === 'skill') {
        addSkill(meta.itemId)
        setLiveMessage(`Added ${itemLabel} to Skills.`)
        return
      }

      if (zoneId === 'zone-layers' && meta.type === 'layer') {
        addLayer(meta.itemId)
        setLiveMessage(`Added ${itemLabel} to Personality Layers.`)
      }
    },
    [addLayer, addSkill, labelFromMeta, setProfile, setProvider],
  )

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const maybeMeta = event.active.data.current
    if (isDragMeta(maybeMeta)) {
      setActiveDrag(maybeMeta)
      setLiveMessage(`Picked up ${labelFromMeta(maybeMeta)}.`)
    }
  }, [labelFromMeta])

  const handleDragCancel = useCallback(() => {
    setActiveDrag(null)
    setLiveMessage('Drag cancelled.')
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveDrag(null)
      const { active, over } = event
      if (!over) {
        return
      }

      const activeMeta = active.data.current
      if (!isDragMeta(activeMeta)) {
        return
      }

      const overId = String(over.id)
      if (overId.startsWith('zone-')) {
        dropInZone(activeMeta, overId)
        return
      }

      const overMeta = over.data.current
      if (!isDragMeta(overMeta)) {
        return
      }

      if (
        activeMeta.origin === 'selected' &&
        overMeta.origin === 'selected' &&
        activeMeta.type === overMeta.type
      ) {
        if (activeMeta.type === 'skill') {
          const fromIndex = draft.skillIds.indexOf(activeMeta.itemId)
          const toIndex = draft.skillIds.indexOf(overMeta.itemId)
          if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
            return
          }
          setDraft((prev) => ({
            ...prev,
            skillIds: arrayMove(prev.skillIds, fromIndex, toIndex),
          }))
          setLiveMessage(
            `Moved ${labelFromMeta(activeMeta)} to position ${toIndex + 1} in Skills.`,
          )
        }

        if (activeMeta.type === 'layer') {
          const fromIndex = draft.layerIds.indexOf(activeMeta.itemId)
          const toIndex = draft.layerIds.indexOf(overMeta.itemId)
          if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) {
            return
          }
          setDraft((prev) => ({
            ...prev,
            layerIds: arrayMove(prev.layerIds, fromIndex, toIndex),
          }))
          setLiveMessage(
            `Moved ${labelFromMeta(activeMeta)} to position ${toIndex + 1} in Personality Layers.`,
          )
        }
      }
    },
    [draft.layerIds, draft.skillIds, dropInZone, labelFromMeta],
  )

  const overlayLabel = useMemo(() => {
    if (!activeDrag) {
      return ''
    }

    if (activeDrag.type === 'profile') {
      return profileById.get(activeDrag.itemId)?.name ?? activeDrag.itemId
    }
    if (activeDrag.type === 'skill') {
      return skillById.get(activeDrag.itemId)?.name ?? activeDrag.itemId
    }
    if (activeDrag.type === 'layer') {
      return layerById.get(activeDrag.itemId)?.name ?? activeDrag.itemId
    }
    return activeDrag.itemId
  }, [activeDrag, layerById, profileById, skillById])

  return (
    <Shell>
      <AppHeader
        initials="BA"
        name="Bhuwan Adhikari"
        portfolioUrl="https://bhuwanadhikari54.com.np"
        resumeUrl="/resume.pdf"
      />

      <Header>
        <MetaRow>
          <Button type="button" $variant="neutral" onClick={() => void refresh()}>
            {loading ? 'Refreshing...' : 'Reload Data'}
          </Button>
          <Status>Session: {formatSession(sessionSeconds)}</Status>
        </MetaRow>
      </Header>

      <HelperStrip>
        <HelperTitle>AI Agent Profile Builder</HelperTitle>
        <HelperPrimary>
          Compose agents with drag and drop, then save reusable presets.
        </HelperPrimary>
        <HelperSecondary>
          Keyboard tip: focus a draggable item and use Space to pick up, arrow keys to
          move, then Space again to drop.
        </HelperSecondary>
      </HelperStrip>

      <MainGrid>
        {data ? (
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragCancel={handleDragCancel}
            onDragEnd={handleDragEnd}
          >
            <PaletteColumn
              draft={draft}
              profiles={profiles}
              skills={skills}
              layers={layers}
              providers={AI_PROVIDERS}
              onSetProfile={setProfile}
              onAddSkill={addSkill}
              onAddLayer={addLayer}
              onSetProvider={setProvider}
            />

            <RightColumn>
              {error && <Status $error>{error}</Status>}
              <BuilderCanvas
                draft={draft}
                selectedProfile={selectedProfile}
                selectedSkills={selectedSkills}
                selectedLayers={selectedLayers}
                providerLabel={draft.provider}
                onNameChange={(name) => setDraft((prev) => ({ ...prev, name }))}
                onRemoveSkill={removeSkill}
                onRemoveLayer={removeLayer}
                onSave={saveAgent}
                onClearProfile={clearProfile}
                onClearProvider={clearProvider}
              />
              <SavedAgentsSection
                agents={savedAgents}
                profileById={profileById}
                skillById={skillById}
                layerById={layerById}
                onLoad={loadAgent}
                onDelete={deleteAgent}
                onClear={clearAllAgents}
              />
            </RightColumn>

            <DragOverlay>
              {overlayLabel ? <OverlayCard>{overlayLabel}</OverlayCard> : null}
            </DragOverlay>

            <LiveRegion aria-live="polite" aria-atomic="true">
              {liveMessage}
            </LiveRegion>
          </DndContext>
        ) : (
          <Surface>
            <Status>{loading ? 'Loading initial data...' : 'No data loaded yet.'}</Status>
            {error && <Status $error>{error}</Status>}
          </Surface>
        )}
      </MainGrid>

      {confirmState && (
        <PopConfirmDialog
          open={Boolean(confirmState)}
          title={confirmState.title}
          description={confirmState.description}
          confirmLabel={confirmState.confirmLabel}
          cancelLabel={confirmState.cancelLabel}
          showCancel={confirmState.showCancel}
          confirmVariant={confirmState.confirmVariant}
          position="top-right"
          onConfirm={confirmState.onConfirm}
          onCancel={() => setConfirmState(null)}
        />
      )}

      <AppFooter />
    </Shell>
  )
}

export default App
