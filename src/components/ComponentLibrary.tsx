import { memo, useState, useMemo, useCallback } from 'react'
import {
  User,
  Zap,
  Layers,
  Cloud,
  Search,
  HeadphonesIcon,
  Code2,
  BarChart3,
  PenTool,
  TrendingUp,
  DollarSign,
  Users,
  Terminal,
  Scale,
  Palette,
} from 'lucide-react'
import { useDraggable } from '@dnd-kit/core'
import type { AgentData, AgentProfile } from '../types'
import { AI_PROVIDERS } from '../types'
import { useAgentBuilder } from '../context/AgentBuilderContext'
import { DraggableCard } from './DraggableCard'

type Tab = 'profiles' | 'skills' | 'layers' | 'providers'

const TABS: { id: Tab; label: string; icon: typeof User }[] = [
  { id: 'profiles', label: 'Profiles', icon: User },
  { id: 'skills', label: 'Skills', icon: Zap },
  { id: 'layers', label: 'Layers', icon: Layers },
  { id: 'providers', label: 'Providers', icon: Cloud },
]

const PROFILE_META: Record<
  string,
  { Icon: typeof User; cls: string; accent: string }
> = {
  'Customer Support':     { Icon: HeadphonesIcon, cls: 'profile-icon-support',   accent: '#0ea5e9' },
  'Code Assistant':       { Icon: Code2,          cls: 'profile-icon-code',      accent: '#22c55e' },
  'Data Analyst':         { Icon: BarChart3,      cls: 'profile-icon-data',      accent: '#8b5cf6' },
  'Creative Writer':      { Icon: PenTool,        cls: 'profile-icon-creative',  accent: '#ec4899' },
  'Sales Representative': { Icon: TrendingUp,     cls: 'profile-icon-sales',     accent: '#f59e0b' },
  'Financial Advisor':    { Icon: DollarSign,     cls: 'profile-icon-financial', accent: '#06b6d4' },
  'HR Assistant':         { Icon: Users,          cls: 'profile-icon-hr',        accent: '#f97316' },
  'DevOps Engineer':      { Icon: Terminal,       cls: 'profile-icon-devops',    accent: '#64748b' },
  'Legal Consultant':     { Icon: Scale,          cls: 'profile-icon-legal',     accent: '#a78bfa' },
  'UI/UX Designer':       { Icon: Palette,        cls: 'profile-icon-design',    accent: '#f472b6' },
}

/* ── Draggable Profile Card ── entire card is the drag surface ── */
function DraggableProfileCard({
  profile,
  isSelected,
  onSelect,
}: {
  profile: AgentProfile
  isSelected: boolean
  onSelect: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: profile.id,
    data: { type: 'profile', itemId: profile.id },
  })

  const meta = PROFILE_META[profile.name]
  const Icon = meta?.Icon ?? User

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={onSelect}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
        opacity: isDragging ? 0.42 : 1,
        boxShadow: isDragging
          ? `0 16px 40px rgba(139,92,246,0.28)`
          : isSelected
            ? `0 0 18px ${meta?.accent ?? '#8b5cf6'}28`
            : 'none',
      }}
      className={`profile-card w-full text-left p-3.5 cursor-grab active:cursor-grabbing select-none touch-none ${isSelected ? 'profile-card-selected' : ''}`}
    >
      <div className="flex items-center gap-2.5 mb-2">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-md ${meta?.cls ?? 'bg-surface-lighter'}`}
        >
          <Icon className="w-4 h-4 text-white" />
        </div>
        <span
          className="text-xs font-semibold leading-tight"
          style={{ color: isSelected ? (meta?.accent ?? '#a78bfa') : '#e8f4f8' }}
        >
          {profile.name}
        </span>
      </div>
      <p className="text-[11px] text-text-muted leading-relaxed line-clamp-2">
        {profile.description}
      </p>

      {isSelected && (
        <div
          className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center animate-fade-in pointer-events-none"
          style={{ backgroundColor: meta?.accent ?? '#8b5cf6' }}
        >
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  )
}

/* ── Draggable Provider Card ── entire card is the drag surface ── */
function DraggableProviderCard({
  providerId,
  providerName,
  providerColor,
  isActive,
  onSelect,
}: {
  providerId: string
  providerName: string
  providerColor: string
  isActive: boolean
  onSelect: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: providerId,
    data: { type: 'provider', itemId: providerId },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={onSelect}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
        background: isDragging
          ? `${providerColor}18`
          : isActive
            ? `${providerColor}12`
            : 'rgba(15,40,62,0.28)',
        border: `1px solid ${
          isDragging
            ? `${providerColor}55`
            : isActive
              ? `${providerColor}40`
              : 'rgba(100,200,230,0.12)'
        }`,
        boxShadow: isDragging
          ? `0 16px 40px ${providerColor}30`
          : isActive
            ? `0 0 16px ${providerColor}20`
            : 'none',
        opacity: isDragging ? 0.45 : 1,
      }}
      className="relative w-full p-3 rounded-xl transition-all duration-200 cursor-grab active:cursor-grabbing select-none touch-none"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 shadow-md pointer-events-none"
          style={{ backgroundColor: providerColor }}
        >
          {providerName.charAt(0)}
        </div>
        <div className="min-w-0 pointer-events-none">
          <p className="text-sm font-semibold text-text-primary truncate">{providerName}</p>
          <p className="text-[11px] text-text-muted">AI Language Model</p>
        </div>
        {isActive && (
          <div
            className="ml-auto w-5 h-5 rounded-full flex items-center justify-center animate-fade-in shrink-0 pointer-events-none"
            style={{ backgroundColor: providerColor }}
          >
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Main Component Library ── */
interface ComponentLibraryProps {
  data: AgentData
}

export const ComponentLibrary = memo(function ComponentLibrary({ data }: ComponentLibraryProps) {
  const [activeTab, setActiveTab] = useState<Tab>('profiles')
  const [searchQuery, setSearchQuery] = useState('')
  const { state, dispatch } = useAgentBuilder()

  const handleProfileSelect = useCallback(
    (profileId: string) => {
      dispatch({
        type: 'SET_PROFILE',
        payload: state.selectedProfile === profileId ? '' : profileId,
      })
    },
    [dispatch, state.selectedProfile],
  )

  const handleSkillToggle = useCallback(
    (skillId: string) => {
      dispatch({
        type: state.selectedSkills.includes(skillId) ? 'REMOVE_SKILL' : 'ADD_SKILL',
        payload: skillId,
      })
    },
    [dispatch, state.selectedSkills],
  )

  const handleLayerToggle = useCallback(
    (layerId: string) => {
      dispatch({
        type: state.selectedLayers.includes(layerId) ? 'REMOVE_LAYER' : 'ADD_LAYER',
        payload: layerId,
      })
    },
    [dispatch, state.selectedLayers],
  )

  const handleProviderSelect = useCallback(
    (providerId: string) => {
      dispatch({
        type: 'SET_PROVIDER',
        payload: state.selectedProvider === providerId ? '' : providerId,
      })
    },
    [dispatch, state.selectedProvider],
  )

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    if (!q) return null
    return {
      profiles: data.agentProfiles.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      ),
      skills: data.skills.filter(
        (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
      ),
      layers: data.layers.filter(
        (l) => l.name.toLowerCase().includes(q) || l.type.toLowerCase().includes(q) || l.description.toLowerCase().includes(q),
      ),
    }
  }, [searchQuery, data])

  const profiles = filtered?.profiles ?? data.agentProfiles
  const skills   = filtered?.skills   ?? data.skills
  const layers   = filtered?.layers   ?? data.layers

  return (
    <aside className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div
        className="px-4 pt-4 pb-3 space-y-3 border-b"
        style={{ borderBottomColor: 'rgba(100,200,230,0.10)' }}
      >
        <h2 className="text-sm font-bold text-text-primary tracking-wide uppercase">
          Component Library
        </h2>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" />
          <input
            type="text"
            placeholder="Search components…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none transition-all rounded-lg"
            style={{
              background: 'rgba(10, 28, 45, 0.32)',
              border: '1px solid rgba(100,200,230,0.14)',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)')}
            onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(100,200,230,0.14)')}
          />
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-lg"
          style={{ background: 'rgba(8, 20, 35, 0.35)', border: '1px solid rgba(100,200,230,0.16)' }}
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-xs font-medium transition-all"
              style={
                activeTab === id
                  ? {
                      background: 'rgba(139,92,246,0.12)',
                      color: '#a78bfa',
                      border: '1px solid rgba(139,92,246,0.35)',
                    }
                  : {
                      color: '#5a7a90',
                      border: '1px solid transparent',
                    }
              }
            >
              <Icon className="w-3 h-3" />
              <span className="hidden xl:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-3 py-3">

        {/* ── PROFILES ── 2-column grid, each card draggable */}
        {activeTab === 'profiles' && (
          <div className="space-y-2">
            {profiles.length === 0 ? (
              <p className="text-sm text-text-muted text-center py-8">
                No profiles match your search.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {profiles.map((profile) => (
                  <DraggableProfileCard
                    key={profile.id}
                    profile={profile}
                    isSelected={state.selectedProfile === profile.id}
                    onSelect={() => handleProfileSelect(profile.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── SKILLS ── draggable */}
        {activeTab === 'skills' && (
          <div className="space-y-2">
            {skills.length === 0 ? (
              <p className="text-sm text-text-muted text-center py-8">No skills match your search.</p>
            ) : (
              skills.map((skill) => (
                <DraggableCard
                  key={skill.id}
                  id={skill.id}
                  type="skill"
                  name={skill.name}
                  description={skill.description}
                  badge={skill.category}
                  badgeColor="#f59e0b"
                  isSelected={state.selectedSkills.includes(skill.id)}
                  onToggle={() => handleSkillToggle(skill.id)}
                />
              ))
            )}
          </div>
        )}

        {/* ── LAYERS ── draggable */}
        {activeTab === 'layers' && (
          <div className="space-y-2">
            {layers.length === 0 ? (
              <p className="text-sm text-text-muted text-center py-8">No layers match your search.</p>
            ) : (
              layers.map((layer) => (
                <DraggableCard
                  key={layer.id}
                  id={layer.id}
                  type="layer"
                  name={layer.name}
                  description={layer.description}
                  badge={layer.type}
                  badgeColor="#ec4899"
                  isSelected={state.selectedLayers.includes(layer.id)}
                  onToggle={() => handleLayerToggle(layer.id)}
                />
              ))
            )}
          </div>
        )}

        {/* ── PROVIDERS ── draggable */}
        {activeTab === 'providers' && (
          <div className="space-y-2">
            {AI_PROVIDERS.map((provider) => (
              <DraggableProviderCard
                key={provider.id}
                providerId={provider.id}
                providerName={provider.name}
                providerColor={provider.color}
                isActive={state.selectedProvider === provider.id}
                onSelect={() => handleProviderSelect(provider.id)}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  )
})
