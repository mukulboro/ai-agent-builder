import { useAgentStore } from '../store'

export function Header() {
  const { sessionTime, loading, fetchAPI } = useAgentStore()

  return (
    <header className="mb-lg">
      <h1 className="text-2xl font-semibold text-text-primary">AI Agent Builder</h1>
      <p className="text-text-secondary mt-1">
        Design your custom AI personality and capability set.
      </p>
      <div className="flex items-center gap-md mt-3">
        <button
          onClick={fetchAPI}
          disabled={loading}
          className="px-4 py-2 bg-bg-panel border border-border rounded-lg text-sm hover:border-border-strong disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Fetching...' : 'Reload Data'}
        </button>
        <span className="text-sm text-text-muted">Session: {sessionTime}s</span>
      </div>
    </header>
  )
}
