import { useState, useEffect } from 'react'
import type { AgentData, SavedAgent } from './shared/types'
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Input,
  Select,
  SelectItem,
  Divider,
  Badge,
  Avatar,
  Tooltip,
  ScrollShadow,
  Progress,
} from '@heroui/react'

// ── icons (inline SVGs to avoid extra deps) ──────────────────────────────────
const IconBolt = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13 2L4.09 12.97H11L10 22l8.91-10.97H13L13 2z" />
  </svg>
)
const IconLayer = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
)
const IconRefresh = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
)
const IconTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
)
const IconUpload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)
const IconX = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)
const IconSave = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
  </svg>
)
const IconCpu = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />
  </svg>
)

const PROVIDER_COLORS: Record<string, string> = {
  Gemini: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  ChatGPT: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Kimi: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Claude: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  DeepSeek: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
}

const PROVIDERS = ['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek']

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

// ── completion score ──────────────────────────────────────────────────────────
function useCompletionScore(profile: string, skills: string[], layers: string[], provider: string) {
  const parts = [!!profile, skills.length > 0, layers.length > 0, !!provider]
  const score = Math.round((parts.filter(Boolean).length / parts.length) * 100)
  return score
}

export default function App() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [selectedProfile, setSelectedProfile] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [selectedProvider, setSelectedProvider] = useState('')
  const [sessionTime, setSessionTime] = useState(0)

  const completionScore = useCompletionScore(selectedProfile, selectedSkills, selectedLayers, selectedProvider)

  // timers & persistence -------------------------------------------------------
  useEffect(() => {
    const t = setInterval(() => setSessionTime(p => p + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('savedAgents')
    if (saved) {
      try { setSavedAgents(JSON.parse(saved)) } catch { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      console.log(`[Heartbeat] agent="${agentName || '(draft)'}"`)
    }, 8000)
    return () => clearInterval(t)
  }, [agentName])

  // data fetch -----------------------------------------------------------------
  const fetchAPI = async () => {
    setLoading(true)
    setError(null)
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise(r => setTimeout(r, delay))
      const res = await fetch('/data.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setData(await res.json())
    } catch (e: any) {
      setError(e.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAPI() }, [])

  // handlers -------------------------------------------------------------------
  const handleSkillSelect = (keys: any) => {
    const id = [...keys][0] as string
    if (id && !selectedSkills.includes(id)) setSelectedSkills(p => [...p, id])
  }

  const handleLayerSelect = (keys: any) => {
    const id = [...keys][0] as string
    if (id && !selectedLayers.includes(id)) setSelectedLayers(p => [...p, id])
  }

  const handleSaveAgent = () => {
    if (!agentName.trim()) return
    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }
    const updated = [...savedAgents, newAgent]
    setSavedAgents(updated)
    localStorage.setItem('savedAgents', JSON.stringify(updated))
    setAgentName('')
  }

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers(agent.layerIds || [])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }

  const handleDeleteAgent = (i: number) => {
    const updated = savedAgents.filter((_, idx) => idx !== i)
    setSavedAgents(updated)
    localStorage.setItem('savedAgents', JSON.stringify(updated))
  }

  // ── render ──────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 font-['Sora',sans-serif]">
      {/* noise overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03] z-0"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")', backgroundSize: '200px' }}
      />

      {/* top accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">

        {/* ── HEADER ─────────────────────────────────────────────────────── */}
        <header className="mb-10">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <IconCpu />
                </div>
                <span className="text-xs font-mono tracking-[0.3em] text-cyan-500 uppercase">Neural Studio</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white">AI Agent Builder</h1>
              <p className="text-slate-400 text-sm mt-1">Design your custom AI personality and capability set.</p>
            </div>

            <div className="flex items-center gap-3">
              {/* session timer */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/50">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-300">{formatTime(sessionTime)}</span>
              </div>

              <Button
                onPress={fetchAPI}
                isDisabled={loading}
                isLoading={loading}
                size="sm"
                className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 font-medium"
                startContent={!loading && <IconRefresh />}
              >
                {loading ? 'Syncing…' : 'Reload Config'}
              </Button>
            </div>
          </div>
        </header>

        {/* ── MAIN GRID ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0">

          {/* ── LEFT PANEL ─────────────────────────────────────────────── */}
          <div className="pr-0 lg:pr-8 pb-8 lg:pb-0">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-5 h-5 rounded bg-slate-700 flex items-center justify-center text-slate-400"><IconBolt /></span>
              <h2 className="text-sm font-semibold tracking-widest uppercase text-slate-400">Configuration</h2>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-mono">
                ⚠ {error}
              </div>
            )}

            {loading && (
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span>Fetching configuration data…</span>
                </div>
                <Progress isIndeterminate size="sm" className="w-full" classNames={{ indicator: 'bg-cyan-500' }} />
              </div>
            )}

            {!data && !loading && !error && (
              <p className="text-slate-500 text-sm">No data loaded.</p>
            )}

            {data && (
              <div className="flex flex-col gap-5">
                {/* Base Profile */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-slate-500 uppercase mb-2">
                    Base Profile
                  </label>
                  <Select
                    placeholder="Select a profile"
                    selectedKeys={selectedProfile ? new Set([selectedProfile]) : new Set()}
                    onSelectionChange={(keys) => setSelectedProfile([...keys][0] as string)}
                    classNames={{
                      base: 'w-full',
                      trigger: 'bg-slate-800/80 border border-slate-700 hover:border-cyan-500/50 data-[focus=true]:border-cyan-500 rounded-xl text-slate-200',
                      listboxWrapper: 'bg-slate-800 border border-slate-700 rounded-xl',
                      value: 'text-slate-200',
                    }}
                  >
                    {data.agentProfiles.map(p => (
                      <SelectItem key={p.id} className="text-slate-300 data-[hover=true]:bg-slate-700">{p.name}</SelectItem>
                    ))}
                  </Select>
                  {selectedProfile && (
                    <p className="mt-2 text-xs text-slate-500 leading-relaxed pl-1">
                      {data.agentProfiles.find(p => p.id === selectedProfile)?.description}
                    </p>
                  )}
                </div>

                <Divider className="bg-slate-700/50" />

                {/* Skills */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-slate-500 uppercase mb-2">
                    Add Skill
                  </label>
                  <Select
                    placeholder="Select a skill to add"
                    selectedKeys={new Set()}
                    onSelectionChange={handleSkillSelect}
                    classNames={{
                      base: 'w-full',
                      trigger: 'bg-slate-800/80 border border-slate-700 hover:border-violet-500/50 data-[focus=true]:border-violet-500 rounded-xl text-slate-200',
                      listboxWrapper: 'bg-slate-800 border border-slate-700 rounded-xl',
                      value: 'text-slate-200',
                    }}
                  >
                    {data.skills.map(s => (
                      <SelectItem key={s.id} className="text-slate-300 data-[hover=true]:bg-slate-700">
                        {s.name} — <span className="opacity-50">{s.category}</span>
                      </SelectItem>
                    ))}
                  </Select>

                  {selectedSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedSkills.map(id => {
                        const sk = data.skills.find(s => s.id === id)
                        return (
                          <Chip
                            key={id}
                            onClose={() => setSelectedSkills(p => p.filter(x => x !== id))}
                            size="sm"
                            classNames={{
                              base: 'bg-violet-500/15 border border-violet-500/30',
                              content: 'text-violet-300 text-xs font-medium',
                              closeButton: 'text-violet-400 hover:text-violet-200',
                            }}
                          >
                            {sk?.name}
                          </Chip>
                        )
                      })}
                    </div>
                  )}
                </div>

                <Divider className="bg-slate-700/50" />

                {/* Layers */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-slate-500 uppercase mb-2">
                    Personality Layer
                  </label>
                  <Select
                    placeholder="Select a layer to add"
                    selectedKeys={new Set()}
                    onSelectionChange={handleLayerSelect}
                    classNames={{
                      base: 'w-full',
                      trigger: 'bg-slate-800/80 border border-slate-700 hover:border-rose-500/50 data-[focus=true]:border-rose-500 rounded-xl text-slate-200',
                      listboxWrapper: 'bg-slate-800 border border-slate-700 rounded-xl',
                      value: 'text-slate-200',
                    }}
                  >
                    {data.layers.map(l => (
                      <SelectItem key={l.id} className="text-slate-300 data-[hover=true]:bg-slate-700">
                        {l.name} — <span className="opacity-50">{l.type}</span>
                      </SelectItem>
                    ))}
                  </Select>

                  {selectedLayers.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedLayers.map(id => {
                        const ly = data.layers.find(l => l.id === id)
                        return (
                          <Chip
                            key={id}
                            onClose={() => setSelectedLayers(p => p.filter(x => x !== id))}
                            size="sm"
                            classNames={{
                              base: 'bg-rose-500/15 border border-rose-500/30',
                              content: 'text-rose-300 text-xs font-medium',
                              closeButton: 'text-rose-400 hover:text-rose-200',
                            }}
                          >
                            {ly?.name}
                          </Chip>
                        )
                      })}
                    </div>
                  )}
                </div>

                <Divider className="bg-slate-700/50" />

                {/* Provider */}
                <div>
                  <label className="block text-xs font-mono tracking-widest text-slate-500 uppercase mb-2">
                    AI Provider
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PROVIDERS.map(p => (
                      <button
                        key={p}
                        onClick={() => setSelectedProvider(prev => prev === p ? '' : p)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                          selectedProvider === p
                            ? PROVIDER_COLORS[p]
                            : 'border-slate-700 bg-slate-800/50 text-slate-500 hover:border-slate-600 hover:text-slate-300'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── DIVIDER ─────────────────────────────────────────────────── */}
          <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-slate-700 to-transparent mx-0" />

          {/* ── RIGHT PANEL ─────────────────────────────────────────────── */}
          <div className="pt-8 lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-5 h-5 rounded bg-slate-700 flex items-center justify-center text-slate-400"><IconLayer /></span>
              <h2 className="text-sm font-semibold tracking-widest uppercase text-slate-400">Agent Preview</h2>
            </div>

            {/* Completion ring */}
            <Card className="bg-slate-800/60 border border-slate-700/60 mb-5 rounded-2xl">
              <CardBody className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Build Completion</span>
                  <span className="text-sm font-bold text-cyan-400 font-mono">{completionScore}%</span>
                </div>
                <Progress
                  value={completionScore}
                  size="sm"
                  classNames={{
                    track: 'bg-slate-700',
                    indicator: completionScore === 100
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                      : 'bg-gradient-to-r from-cyan-600 to-cyan-400',
                  }}
                />
                <div className="flex gap-3 mt-3">
                  {[
                    { label: 'Profile', active: !!selectedProfile },
                    { label: 'Skills', active: selectedSkills.length > 0 },
                    { label: 'Layers', active: selectedLayers.length > 0 },
                    { label: 'Provider', active: !!selectedProvider },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                      <span className={`text-xs ${item.active ? 'text-slate-300' : 'text-slate-600'}`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Profile display */}
            <Card className="bg-slate-800/40 border border-slate-700/40 mb-3 rounded-2xl">
              <CardBody className="p-4">
                <p className="text-xs font-mono text-slate-600 uppercase tracking-widest mb-2">Profile</p>
                {selectedProfile && data ? (
                  <div>
                    <p className="font-semibold text-slate-100 text-sm">{data.agentProfiles.find(p => p.id === selectedProfile)?.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{data.agentProfiles.find(p => p.id === selectedProfile)?.description}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-600 italic">No profile selected</p>
                )}
              </CardBody>
            </Card>

            {/* Skills & Layers row */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <Card className="bg-slate-800/40 border border-violet-500/20 rounded-2xl">
                <CardBody className="p-4">
                  <p className="text-xs font-mono text-violet-500/70 uppercase tracking-widest mb-2">Skills</p>
                  {selectedSkills.length > 0 && data ? (
                    <div className="flex flex-col gap-1">
                      {selectedSkills.map(id => (
                        <div key={id} className="flex items-center justify-between">
                          <span className="text-xs text-slate-300">{data.skills.find(s => s.id === id)?.name}</span>
                          <button onClick={() => setSelectedSkills(p => p.filter(x => x !== id))} className="text-slate-600 hover:text-rose-400 transition-colors"><IconX /></button>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-xs text-slate-600 italic">None</p>}
                </CardBody>
              </Card>

              <Card className="bg-slate-800/40 border border-rose-500/20 rounded-2xl">
                <CardBody className="p-4">
                  <p className="text-xs font-mono text-rose-500/70 uppercase tracking-widest mb-2">Layers</p>
                  {selectedLayers.length > 0 && data ? (
                    <div className="flex flex-col gap-1">
                      {selectedLayers.map(id => (
                        <div key={id} className="flex items-center justify-between">
                          <span className="text-xs text-slate-300">{data.layers.find(l => l.id === id)?.name}</span>
                          <button onClick={() => setSelectedLayers(p => p.filter(x => x !== id))} className="text-slate-600 hover:text-rose-400 transition-colors"><IconX /></button>
                        </div>
                      ))}
                    </div>
                  ) : <p className="text-xs text-slate-600 italic">None</p>}
                </CardBody>
              </Card>
            </div>

            {/* Provider badge */}
            {selectedProvider && (
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-4 ${PROVIDER_COLORS[selectedProvider]}`}>
                <IconCpu />
                {selectedProvider}
              </div>
            )}

            <Divider className="bg-slate-700/40 my-4" />

            {/* Save row */}
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">Save Agent</p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter agent name…"
                  value={agentName}
                  onValueChange={setAgentName}
                  size="sm"
                  classNames={{
                    base: 'flex-1',
                    inputWrapper: 'bg-slate-800 border border-slate-700 hover:border-slate-600 data-[focus-within=true]:border-cyan-500 rounded-xl',
                    input: 'text-slate-200 placeholder:text-slate-600 text-sm',
                  }}
                  onKeyDown={e => e.key === 'Enter' && handleSaveAgent()}
                />
                <Button
                  onPress={handleSaveAgent}
                  isDisabled={!agentName.trim()}
                  size="sm"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold rounded-xl px-4 disabled:opacity-30"
                  startContent={<IconSave />}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* ── SAVED AGENTS ─────────────────────────────────────────────────── */}
        {savedAgents.length > 0 && (
          <div className="mt-10">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8" />
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold tracking-widest uppercase text-slate-400">Saved Agents</h2>
                <Badge
                  content={savedAgents.length}
                  size="sm"
                  classNames={{ badge: 'bg-cyan-500 text-slate-900 font-bold text-[10px]' }}
                >
                  <span />
                </Badge>
              </div>
              <Button
                onPress={() => {
                  if (confirm('Clear all saved agents?')) {
                    setSavedAgents([])
                    localStorage.removeItem('savedAgents')
                  }
                }}
                size="sm"
                variant="bordered"
                className="border-slate-700 text-slate-500 hover:border-rose-500/50 hover:text-rose-400 text-xs rounded-lg"
                startContent={<IconTrash />}
              >
                Clear All
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {savedAgents.map((agent, i) => (
                <Card
                  key={i}
                  className="bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-200 hover:shadow-[0_0_20px_rgba(6,182,212,0.06)] rounded-2xl group"
                >
                  <CardHeader className="pb-2 px-4 pt-4">
                    <div className="flex items-start gap-3 w-full">
                      <Avatar
                        name={agent.name[0]?.toUpperCase()}
                        size="sm"
                        classNames={{
                          base: 'bg-gradient-to-br from-cyan-500/30 to-violet-500/30 border border-slate-600',
                          name: 'text-slate-200 font-bold text-xs',
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-100 text-sm truncate">{agent.name}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {data?.agentProfiles.find(p => p.id === agent.profileId)?.name || 'No profile'}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="px-4 pt-0 pb-4">
                    <div className="flex gap-3 text-xs text-slate-500 mb-4">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                        {agent.skillIds?.length ?? 0} skills
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        {agent.layerIds?.length ?? 0} layers
                      </span>
                      {agent.provider && (
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${PROVIDER_COLORS[agent.provider] ?? 'border-slate-600 text-slate-400'}`}>
                          {agent.provider}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onPress={() => handleLoadAgent(agent)}
                        size="sm"
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs rounded-lg font-medium"
                        startContent={<IconUpload />}
                      >
                        Load
                      </Button>
                      <Button
                        onPress={() => handleDeleteAgent(i)}
                        size="sm"
                        isIconOnly
                        className="bg-slate-700/50 hover:bg-rose-500/20 hover:border-rose-500/40 border border-slate-700 text-slate-500 hover:text-rose-400 rounded-lg transition-all"
                      >
                        <IconTrash />
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* bottom glow line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent mt-10" />
    </div>
  )
}