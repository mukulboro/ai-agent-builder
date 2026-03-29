import type { LibraryProps } from './static/library.type'
import { btnDanger, btnPrimary } from '../../helper/Common.tailwind'
import { IconInbox } from '../../svgs/svgs.view'

const Library = ({
  savedAgents,
  setConfirmDialog,
  handleLoadAgent,
  data,
}: LibraryProps) => {
  if (!savedAgents) return null
  return (
    <section
      className="mt-10 rounded-2xl border border-neutral-200/80 bg-gradient-to-br from-accent-50/50 via-surface to-neutral-50 p-6 shadow-sm sm:p-8"
      aria-labelledby="library-heading"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="library-heading"
            className="text-lg font-bold text-neutral-900"
          >
            Agent library
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            {savedAgents.length === 0
              ? 'Saved presets appear here for quick load.'
              : `${savedAgents.length} saved preset${savedAgents.length === 1 ? '' : 's'}`}
          </p>
        </div>
        {savedAgents.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmDialog({ kind: 'clear' })}
            className={`${btnDanger} self-start sm:self-auto`}
          >
            Clear all
          </button>
        )}
      </div>
      {savedAgents.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-neutral-200 bg-surface/60 py-16 text-center">
          <IconInbox className="mb-3 h-11 w-11 text-neutral-300" />
          <p className="font-medium text-neutral-700">No saved agents yet</p>
          <p className="mt-1 max-w-md text-sm text-neutral-500">
            When you save from the preview panel, cards will show up here so
            you can reload a full configuration in one click.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {savedAgents.map((agent) => (
            <article
              key={agent.id}
              className="flex flex-col rounded-2xl border border-neutral-200/90 bg-surface p-5 shadow-sm transition hover:shadow-md"
            >
              <h3 className="text-base font-bold text-neutral-900">
                {agent.name}
              </h3>
              <dl className="mt-3 space-y-2 text-sm text-neutral-600">
                <div className="flex justify-between gap-2">
                  <dt className="text-neutral-400">Profile</dt>
                  <dd className="max-w-[60%] truncate text-right font-medium text-neutral-800">
                    {data?.agentProfiles.find(
                      (agentProfile) => agentProfile.id === agent.profileId,
                    )?.name ?? '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-neutral-400">Skills</dt>
                  <dd className="font-medium text-neutral-800">
                    {agent.skillIds?.length ?? 0}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-neutral-400">Layers</dt>
                  <dd className="font-medium text-neutral-800">
                    {agent.layerIds?.length ?? 0}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-neutral-400">Provider</dt>
                  <dd className="max-w-[60%] truncate text-right font-medium text-neutral-800">
                    {agent.provider || '—'}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadAgent(agent)}
                  className={`${btnPrimary} flex-1`}
                >
                  Load
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setConfirmDialog({ kind: 'delete', agent })
                  }
                  className="rounded-xl border border-neutral-200 bg-surface px-3 py-2.5 text-sm font-semibold text-danger-700 transition hover:bg-danger-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger-600"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Library
