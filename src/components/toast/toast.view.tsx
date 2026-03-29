// import React from 'react'
import { IconCheck, IconInbox, IconWarning } from '../../svgs/svgs.view'
import type { ToastProps } from './static/toast.type'

export const Toast = ({ setToast, toast }: ToastProps) => {
  if (!toast) return null
  return (
    <div
      className="fixed bottom-6 right-4 left-4 z-[60] flex justify-center sm:left-auto sm:mx-0"
      role="status"
    >
      <div
        className={`flex max-w-md items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg shadow-neutral-900/10 ${
          toast.variant === 'success'
            ? 'border-success-200 bg-success-50 text-success-950'
            : 'border-danger-200 bg-danger-50 text-danger-950'
        }`}
      >
        {toast.variant === 'success' ? (
          <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-success-600" />
        ) : (
          <IconWarning className="mt-0.5 h-5 w-5 shrink-0 text-danger-600" />
        )}
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={() => setToast(null)}
          className="shrink-0 rounded-lg p-1 text-current opacity-60 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          aria-label="Dismiss notification"
        >
          <IconInbox className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
