import type { Toast } from '../hooks/useToast'
import './ToastContainer.css'

interface ToastContainerProps {
  toasts: Toast[]
  onDismiss: (id: number) => void
}

/**
 * ToastContainer Component
 * 
 * Renders floating toast notifications in the bottom-right corner of the application.
 * Utilized by the `useToast` custom hook to provide non-blocking user feedback.
 *
 * @param {ToastContainerProps} props - The array of toasts and a dismiss handler
 * @returns {JSX.Element | null} React Component
 */
export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`toast toast-${t.type}`}
          onClick={() => onDismiss(t.id)}
          role="status"
          aria-live="polite"
        >
          <span className="toast-icon">
            {t.type === 'success' ? '✓' : t.type === 'error' ? '⚠' : 'ℹ'}
          </span>
          <span className="toast-message">{t.message}</span>
        </div>
      ))}
    </div>
  )
}
