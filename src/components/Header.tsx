import { Clock3, RotateCcw, Sparkles } from 'lucide-react'

interface HeaderProps {
  loading: boolean
  sessionTime: number
  onReload: () => void
}

export default function Header({
  loading,
  sessionTime,
  onReload,
}: HeaderProps) {
  return (
    <header className="mb-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-300">
            <Sparkles className="h-4 w-4" />
            AI Agent Profile Builder
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Build powerful AI agents visually
          </h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Create, organize, and save custom AI agent configurations with a
            clean and modern drag-and-drop experience.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onReload}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 px-4 py-3 font-medium text-white transition hover:bg-indigo-400 disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" />
            {loading ? 'Loading...' : 'Reload Data'}
          </button>

          <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-300">
            <Clock3 className="h-4 w-4" />
            Session: {sessionTime}s
          </div>
        </div>
      </div>
    </header>
  )
}