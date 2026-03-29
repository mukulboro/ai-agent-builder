export function IconSpinner({ className }: { className?: string }) {
  return (
    <svg
      className={`animate-spin ${className ?? ''}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}
  
export function IconBolt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.25 1.5L3 13.5h6.75L8.25 22.5 21 8.25h-7.5L11.25 1.5z" />
    </svg>
  )
}

export function IconCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function IconRefresh({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  )
}

export function IconWarning({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  )
}

export function IconInbox({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 001.724-1.067l.856-1.904A2.25 2.25 0 0111.18 8.25h1.64a2.25 2.25 0 001.724-1.067l.856-1.904A2.25 2.25 0 0118.82 4.5H21.75M2.25 13.5L3.6 19.5A2.25 2.25 0 005.85 21h12.3a2.25 2.25 0 002.25-1.5L21.75 13.5M2.25 13.5h6.75m12 0h-6.75m0 0l-.646 2.58a2.25 2.25 0 01-2.184 1.67H9.08a2.25 2.25 0 01-2.184-1.67L6.25 13.5" />
    </svg>
  )
}


export function IconX({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    )
  }
  

export  function Chip({
    label,
    sub,
    onRemove,
  }: {
    label: string
    sub?: string
    onRemove: () => void
  }) {
    return (
      <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-accent-200/80 bg-accent-50 pl-3 pr-1 py-1 text-sm text-accent-950 shadow-sm">
        <span className="min-w-0 truncate font-medium">{label}</span>
        {sub ? (
          <span className="shrink-0 rounded-md bg-surface/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-600">
            {sub}
          </span>
        ) : null}
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-accent-500 transition hover:bg-accent-200/50 hover:text-accent-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          aria-label={`Remove ${label}`}
        >
          <IconX className="h-3.5 w-3.5" />
        </button>
      </span>
    )
  }
  