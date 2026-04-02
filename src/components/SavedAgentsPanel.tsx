import type { SavedAgent, AgentData } from "../types";

interface Props {
  agents: SavedAgent[];
  data: AgentData | null;
  onLoad: (a: SavedAgent, index: number) => void;
  onUnload: () => void;
  onDelete: (i: number) => void;
  loadedIndex: number | null;
  loadedIsDirty: boolean;
}

export default function SavedAgentsPanel({
  agents,
  data,
  onLoad,
  onUnload,
  onDelete,
  loadedIndex,
  loadedIsDirty,
}: Props) {
  return (
    <section className="panel p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Saved Agent Blueprints
        </h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {agents.length} total
        </span>
      </div>

      <div className="grid gap-3">
        {agents.map((agent, i) => {
          const profileName =
            data?.agentProfiles.find(
              (profile) => profile.id === agent.profileId,
            )?.name || "Custom";
          const isLoaded = loadedIndex === i;

          return (
            <article
              key={`${agent.name}-${i}`}
              className={`rounded-2xl border bg-white/80 p-4 shadow-sm backdrop-blur-sm ${
                isLoaded
                  ? "border-emerald-300 ring-2 ring-emerald-100"
                  : "border-slate-200/80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {agent.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{profileName}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  {isLoaded && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-800">
                      Loaded
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
                    {agent.skillIds.length} skills
                  </span>
                  <span className="rounded-full bg-cyan-50 px-2.5 py-1 font-medium text-cyan-700">
                    {agent.layerIds.length} layers
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => onLoad(agent, i)}
                  className={isLoaded ? "btn-primary" : "btn-secondary"}
                  type="button"
                >
                  {isLoaded ? "Loaded to Builder" : "Load"}
                </button>
                {isLoaded && (
                  <button
                    onClick={onUnload}
                    className="btn-secondary"
                    type="button"
                  >
                    {loadedIsDirty ? "Unload (Keep Changes)" : "Unload"}
                  </button>
                )}
                <button
                  onClick={() => onDelete(i)}
                  className="btn-danger"
                  type="button"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}

        {agents.length === 0 && (
          <div className="empty-state">
            No saved blueprints yet. Configure your agent and save it to reuse
            later.
          </div>
        )}

        {loadedIndex !== null && loadedIsDirty && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
            Loaded blueprint has unsaved changes in the builder.
          </div>
        )}
      </div>
    </section>
  );
}
