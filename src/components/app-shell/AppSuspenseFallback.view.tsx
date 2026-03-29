/**
 * Shown while a lazy route chunk is loading (Suspense fallback).
 * Keep this module small so it ships in the initial bundle.
 */
export default function AppSuspenseFallback() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gradient-to-br from-neutral-50 via-surface to-accent-50/40 px-4 font-sans"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading application"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-accent-200 border-t-accent-600"
        aria-hidden
      />
      <p className="text-sm font-medium text-neutral-600">Loading application…</p>
    </div>
  )
}
