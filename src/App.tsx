import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AgentBuilder } from './components/AgentBuilder'
import type { AgentData, SavedAgent } from './types'

function normalizeSavedAgents(raw: unknown): SavedAgent[] {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => {
    const a = item as SavedAgent
    return a.id ? a : { ...a, id: crypto.randomUUID() }
  })
}

function App() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [selectedProfile, setSelectedProfile] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [selectedProvider, setSelectedProvider] = useState('')

  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' } | null>(null)

  const sessionTimeRef = useRef(0)
  const sessionTimerDisplayRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      sessionTimeRef.current += 1
      const el = sessionTimerDisplayRef.current
      if (el) {
        el.textContent = `Session ${sessionTimeRef.current}s`
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('savedAgents')
    if (!saved) return
    try {
      const parsed = JSON.parse(saved) as unknown
      const normalized = normalizeSavedAgents(parsed)
      setSavedAgents(normalized)
      if (JSON.stringify(parsed) !== JSON.stringify(normalized)) {
        localStorage.setItem('savedAgents', JSON.stringify(normalized))
      }
    } catch (e) {
      console.error('Failed to parse saved agents', e)
    }
  }, [])

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const analyticsInterval = setInterval(() => {
      if (agentName !== '') {
        console.log(`[Analytics Heartbeat] Draft: "${agentName}"`)
      }
    }, 8000)
    return () => clearInterval(analyticsInterval)
  }, [agentName])

  const fetchAPI = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise((resolve) => setTimeout(resolve, delay))
      const response = await fetch('/data.json')
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch agent data'
      console.error('Error fetching data:', err)
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAPI()
  }, [fetchAPI])

  const profileById = useMemo(() => {
    if (!data) return new Map<string, AgentData['agentProfiles'][number]>()
    return new Map(data.agentProfiles.map((p) => [p.id, p]))
  }, [data])

  const showToast = useCallback((message: string, variant: 'success' | 'error' = 'success') => {
    setToast({ message, variant })
    window.setTimeout(() => setToast(null), 3200)
  }, [])

  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      showToast('Please enter a name for your agent.', 'error')
      return
    }
    const newAgent: SavedAgent = {
      id: crypto.randomUUID(),
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }
    setSavedAgents((prev) => {
      const next = [...prev, newAgent]
      localStorage.setItem('savedAgents', JSON.stringify(next))
      return next
    })
    setAgentName('')
    showToast(`Saved “${newAgent.name}”.`)
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, showToast])

  const handleLoadAgent = useCallback(
    (agent: SavedAgent) => {
      setSelectedProfile(agent.profileId || '')
      setSelectedSkills(agent.skillIds || [])
      setSelectedLayers([...(agent.layerIds || [])])
      setAgentName(agent.name)
      setSelectedProvider(agent.provider || '')
      showToast(`Loaded “${agent.name}” into the builder.`)
    },
    [showToast],
  )

  const handleDeleteAgent = useCallback((idToRemove: string) => {
    setSavedAgents((prev) => {
      const next = prev.filter((a) => a.id !== idToRemove)
      localStorage.setItem('savedAgents', JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Vivasoft · Frontend challenge
          </p>
          <h1 className="mt-2 bg-gradient-to-r from-white via-violet-200 to-fuchsia-300 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
            AI Agent Builder
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
            <strong className="text-white">Library</strong> (violet) = parts to drag in.{' '}
            <strong className="text-amber-200">Workspace</strong> (warm) = where you assemble. On small screens,
            switch tabs at the top of the builder.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fetchAPI()}
            disabled={loading}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Reloading…' : 'Reload data'}
          </button>
          <span
            ref={sessionTimerDisplayRef}
            className="rounded-lg bg-slate-900/50 px-3 py-2 text-sm tabular-nums text-violet-200 ring-1 ring-white/10"
          >
            Session 0s
          </span>
        </div>
      </header>

      {toast ? (
        <div
          role="status"
          className={cnToast(toast.variant)}
        >
          {toast.message}
        </div>
      ) : null}

      <main className="flex flex-1 flex-col gap-10">
        {error ? (
          <div className="rounded-2xl border border-red-400/50 bg-red-950/80 px-4 py-3 text-sm text-red-100 shadow-lg backdrop-blur-sm">
            {error}
          </div>
        ) : null}

        {loading && (
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-violet-400/40 bg-white/10 py-16 backdrop-blur-sm">
            <div
              className="h-10 w-10 animate-spin rounded-full border-2 border-violet-400/30 border-t-fuchsia-400"
              aria-hidden
            />
            <p className="text-sm font-medium text-violet-200">Loading configuration…</p>
          </div>
        )}

        {!data && !loading && !error ? (
          <p className="text-slate-400">No data loaded.</p>
        ) : null}

        {data && !loading ? (
          <AgentBuilder
            data={data}
            selectedProfile={selectedProfile}
            selectedSkills={selectedSkills}
            selectedLayers={selectedLayers}
            selectedProvider={selectedProvider}
            agentName={agentName}
            onProfileChange={setSelectedProfile}
            onSkillsChange={setSelectedSkills}
            onLayersChange={setSelectedLayers}
            onProviderChange={setSelectedProvider}
            onAgentNameChange={setAgentName}
            onSave={handleSaveAgent}
          />
        ) : null}

        {savedAgents.length > 0 ? (
          <section className="rounded-3xl border border-white/15 bg-white/95 p-5 shadow-2xl shadow-black/20 sm:p-7">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="bg-gradient-to-r from-violet-700 to-fuchsia-600 bg-clip-text text-xl font-black text-transparent">
                Saved agents
              </h2>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Clear all saved agents?')) {
                    localStorage.removeItem('savedAgents')
                    setSavedAgents([])
                  }
                }}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Clear all
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {savedAgents.map((agent) => (
                <article
                  key={agent.id}
                  className="flex flex-col rounded-2xl border border-violet-100 bg-gradient-to-br from-white to-violet-50/50 p-5 shadow-md ring-1 ring-violet-100"
                >
                  <h3 className="text-lg font-bold text-slate-900">{agent.name}</h3>
                  <dl className="mt-3 space-y-2 text-sm text-slate-600">
                    <div>
                      <dt className="inline font-semibold text-slate-800">Profile: </dt>
                      <dd className="inline">
                        {profileById.get(agent.profileId)?.name ?? '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-800">Skills: </dt>
                      <dd className="inline">{agent.skillIds?.length ?? 0}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-800">Layers: </dt>
                      <dd className="inline">{agent.layerIds?.length ?? 0}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-800">Provider: </dt>
                      <dd className="inline">{agent.provider || '—'}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleLoadAgent(agent)}
                      className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110"
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAgent(agent.id)}
                      className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  )
}

function cnToast(variant: 'success' | 'error') {
  const base =
    'fixed bottom-6 left-1/2 z-50 max-w-md -translate-x-1/2 rounded-2xl px-5 py-3 text-sm font-medium shadow-lg'
  if (variant === 'error') {
    return `${base} border border-red-200 bg-red-50 text-red-900`
  }
  return `${base} border border-violet-200 bg-white text-slate-900 shadow-violet-200/50`
}

export default App
