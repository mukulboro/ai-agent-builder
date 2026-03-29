import { memo, useState, useEffect } from 'react'
import { Bot, RefreshCw, FileUser } from 'lucide-react'

function SessionTimer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <span className="text-xs text-text-muted tabular-nums">
      {mins > 0 ? `${mins}m ` : ''}
      {String(secs).padStart(2, '0')}s
    </span>
  )
}

interface HeaderProps {
  loading: boolean
  onRefetch: () => void
  onViewCV: () => void
}

export const Header = memo(function Header({ loading, onRefetch, onViewCV }: HeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-6 py-3 sticky top-0 z-50 border-b"
      style={{
        background: 'linear-gradient(180deg, rgba(5,14,26,0.48) 0%, rgba(5,14,26,0.32) 100%)',
        backdropFilter: 'blur(28px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
        borderBottomColor: 'rgba(100,200,230,0.12)',
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            boxShadow: '0 4px 16px rgba(139,92,246,0.35)',
          }}
        >
          <Bot className="w-4.5 h-4.5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight tracking-tight">
            <span className="gradient-text">AI Agent</span>{' '}
            <span className="text-text-primary">Builder</span>
          </h1>
          <p className="text-[10px] text-text-muted leading-none mt-0.5">
            Design your custom AI personality & capabilities
          </p>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2.5">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            background: 'rgba(15, 35, 55, 0.35)',
            border: '1px solid rgba(100,200,230,0.2)',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <SessionTimer />
        </div>

        <button
          onClick={onViewCV}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-white text-xs font-semibold transition-all hover:opacity-90 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
            boxShadow: '0 4px 14px rgba(139,92,246,0.30)',
          }}
        >
          <FileUser className="w-3.5 h-3.5" />
          Review My CV
        </button>

        <button
          onClick={onRefetch}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-text-secondary text-xs hover:text-accent-light transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: 'rgba(15, 35, 55, 0.32)',
            border: '1px solid rgba(100,200,230,0.2)',
          }}
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>
    </header>
  )
})
