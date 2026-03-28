import { CheckCircle2 } from 'lucide-react'
import type { AgentProfile } from '../types'

interface SummaryCardProps {
  profile?: AgentProfile
  provider: string
}

export default function SummaryCard({
  profile,
  provider,
}: SummaryCardProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
        <p className="mb-2 text-sm font-medium text-slate-400">Profile</p>
        {profile ? (
          <div>
            <h3 className="text-lg font-semibold">{profile.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{profile.description}</p>
          </div>
        ) : (
          <p className="text-sm text-slate-500">No profile selected yet.</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <p className="mb-2 text-sm font-medium text-slate-400">Provider</p>
          <p className="font-semibold">{provider || 'Not selected'}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
          <p className="mb-2 text-sm font-medium text-slate-400">Status</p>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Ready to save
          </div>
        </div>
      </div>
    </div>
  )
}