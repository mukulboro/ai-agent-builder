import { useAgentStore } from '../store'

export function Header() {
  const { sessionTime } = useAgentStore()

  // Format session time as mm:ss
  const minutes = Math.floor(sessionTime / 60)
    .toString()
    .padStart(2, '0')
  const seconds = (sessionTime % 60).toString().padStart(2, '0')
  const formattedTime = `${minutes}:${seconds}`

  return (
    <header className="h-[40px] bg-bg-secondary border-b border-border-tertiary px-5 flex items-center">
      {/* Title with green underscore accent */}
      <h1 className="font-mono text-base font-medium tracking-[0.12em] text-text-secondary">
        AI_AGENT<span className="text-[#639922]">_</span>BUILDER
      </h1>

      {/* Session timer badge */}
      <div className="ml-auto font-mono text-sm font-normal text-text-tertiary border border-border-tertiary rounded px-[7px] py-[2px] flex items-center gap-1">
        <span>⏱</span>
        {formattedTime}
      </div>
    </header>
  )
}
