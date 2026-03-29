import { memo } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import { useAgentBuilder } from '../context/AgentBuilderContext'

const TOAST_CONFIG = {
  success: { icon: CheckCircle, color: '#22c55e' },
  error:   { icon: AlertCircle, color: '#ef4444' },
  info:    { icon: Info,        color: '#06b6d4' },
} as const

export const ToastContainer = memo(function ToastContainer() {
  const { state, dispatch } = useAgentBuilder()
  if (state.toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm">
      {state.toasts.map((toast) => {
        const { icon: Icon, color } = TOAST_CONFIG[toast.type]
        return (
          <div
            key={toast.id}
            className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl animate-slide-in-right"
            style={{
              background: 'rgba(8, 22, 38, 0.55)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${color}30`,
              boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${color}15`,
            }}
          >
            <Icon className="w-4 h-4 shrink-0" style={{ color }} />
            <p className="text-sm text-text-primary flex-1">{toast.message}</p>
            <button
              onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}
              className="p-0.5 rounded text-text-muted hover:text-text-primary transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
})
