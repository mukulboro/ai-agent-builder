import { lazy, Suspense } from 'react'
import Timer from '../../components/timer/timer.view.tsx'
import { PROVIDERS } from '../../helper/common.type'
import { Chip, IconBolt, IconCheck, IconInbox, IconRefresh, IconSpinner, IconWarning } from '../../svgs/svgs.view'
import {
  btnSecondary,
  btnGhost,
  btnPrimary,
  fieldClass,
  builderNativeControlErrorClass,
} from '../../helper/Common.tailwind'
import { BuilderFormField } from '../../components/builder-form/BuilderFormField.view'
import useHome from './home.presenter'
import FullColumnSkeleton from '../../components/skeleton/Skeleton.view'

const Library = lazy(() => import('../../components/library/Library.view'))
const Modal = lazy(() => import('../../components/modal/Modal.view'))
const Toast = lazy(() =>
  import('../../components/toast/toast.view').then((m) => ({ default: m.Toast })),
)

/**
 * Root view: header, two-column builder + preview/save, library, toast, and confirm modal.
 * Loading/error/empty states for configuration fetch live in the Builder column only.
 */
function Home() {
  const {
    data,
    loading,
    error,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    agentName,
    savedAgents,
    selectedProvider,
    editingAgentId,
    fieldErrors,
    skillSelectKey,
    layerSelectKey,
    toast,
    confirmDialog,
    handleClearAll,
    handleDeleteAgent,
    resetBuilderForm,
    handleLayerSelect,
    handleSkillSelect,
    handleSaveAgent,
    handleLoadAgent,
    selectedProfileObj,
    skillsById,
    layersById,
    visibleSkills,
    visibleLayers,
    editingAgent,
    fetchAPI,
    handleBaseProfileChange,
    setToast,
    setConfirmDialog,
    setAgentName,
    setSelectedProvider,
    setFieldErrors,
    setSelectedSkills,
    setSelectedLayers,
  } = useHome()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 font-sans">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="border-b border-slate-200/80 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">
              <IconBolt className="h-3.5 w-3.5 text-indigo-600" />
              Configure · Preview · Save
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              AI Agent Builder
            </h1>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              Shape role, skills, personality layers, and target provider—then
              save reusable presets to your local library.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={fetchAPI} disabled={loading} className={btnSecondary}>
              {/* Header: inline spinner + label while configuration JSON is refetching */}
              {loading ? (
                <>
                  <IconSpinner className="h-4 w-4" />
                  Refreshing…
                </>
              ) : (
                <>
                  <IconRefresh className="h-4 w-4 text-slate-600" />
                  Reload data
                </>
              )}
            </button>
            <div
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 shadow-sm"
              title="Time since this session opened"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden />
              Session · <Timer/>
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        {/* Subtle top progress bar when reloading data while the builder already has content */}
        {loading && data && (
          <div
            className="pointer-events-none absolute inset-x-4 top-4 z-10 h-1 overflow-hidden rounded-full bg-slate-200/80 sm:inset-x-6 lg:inset-x-8"
            aria-hidden
          >
            <div className="h-full w-1/3 animate-[shimmer_1.2s_ease-in-out_infinite] rounded-full bg-indigo-500" />
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* ——— Builder column ——— */}
          <section
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 sm:p-8"
            aria-labelledby="builder-heading"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="builder-heading"
                  className="text-lg font-bold text-slate-900"
                >
                  Builder
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose a base profile, stack capabilities, and tune provider.
                </p>
              </div>
            </div>

            {/* Builder: fetch error slot (failed /data.json or network) */}
            {error && (
              <div
                className="mb-6 flex gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-900"
                role="alert"
              >
                <IconWarning className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <p className="font-semibold">Could not load configuration</p>
                  <p className="mt-1 text-rose-800/90">{error}</p>
                  <button
                    type="button"
                    onClick={fetchAPI}
                    className={`${btnGhost} mt-3 !px-3 !py-1.5 text-rose-800`}
                  >
                    Try again
                  </button>
                </div>
              </div>
            )}

            {/* Builder: full-column skeleton while initial load runs (no data yet) */}
            {loading && !data && (
              <FullColumnSkeleton/>
            )}

            {/* Builder: empty state before first successful fetch */}
            {!data && !loading && !error && (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-14 text-center">
                <IconInbox className="mb-4 h-12 w-12 text-slate-300" />
                <p className="font-medium text-slate-700">No configuration loaded</p>
                <p className="mt-1 max-w-xs text-sm text-slate-500">
                  Use reload to fetch agent profiles, skills, and layers.
                </p>
                <button type="button" onClick={fetchAPI} className={`${btnPrimary} mt-6`}>
                  Load configuration
                </button>
              </div>
            )}

            {/* Builder: interactive form (only after data is loaded) */}
            {data && (
              <div className="space-y-8">
                {/* Per-field validation errors come from fieldErrors.* (BuilderFormField) */}
                <BuilderFormField
                  labelId="field-profile-label"
                  label="Base profile"
                  errorId="field-profile-error"
                  errorMessage={fieldErrors.profile}
                  wrapControlsInGroup
                  controlGroupClassName="mt-2 grid gap-3 sm:grid-cols-2"
                  groupShowsErrorOutline={Boolean(fieldErrors.profile)}
                >
                  {data.agentProfiles.map((agentProfile) => {
                    const on = selectedProfile === agentProfile.id
                    return (
                      <button
                        key={agentProfile.id}
                        type="button"
                        onClick={() => handleBaseProfileChange(agentProfile.id)}
                        className={`rounded-xl border p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                          on
                            ? 'border-indigo-500 bg-indigo-50/80 shadow-md shadow-indigo-500/10 ring-2 ring-indigo-500/20'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-slate-900">
                            {agentProfile.name}
                          </span>
                          {on ? (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">
                              <IconCheck className="h-3.5 w-3.5" />
                            </span>
                          ) : (
                            <span className="h-6 w-6 shrink-0 rounded-full border border-slate-200 bg-slate-50" />
                          )}
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {agentProfile.description}
                        </p>
                      </button>
                    )
                  })}
                </BuilderFormField>

                <BuilderFormField
                  labelId="field-skill-label"
                  label="Add skill"
                  htmlFor="skill-select"
                  errorId="field-skills-error"
                  errorMessage={fieldErrors.skills}
                  wrapControlsInGroup={false}
                >
                  <>
                    <select
                      key={skillSelectKey}
                      id="skill-select"
                      onChange={handleSkillSelect}
                      defaultValue=""
                      disabled={!selectedProfile || loading}
                      aria-invalid={fieldErrors.skills ? true : undefined}
                      aria-describedby={
                        fieldErrors.skills ? 'field-skills-error' : undefined
                      }
                      className={`${fieldClass} mt-1.5 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 ${
                        fieldErrors.skills ? builderNativeControlErrorClass : ''
                      }`}
                    >
                      <option value="" disabled>
                        {!selectedProfile
                          ? 'Select a base profile first…'
                          : 'Choose a skill to add…'}
                      </option>
                      {visibleSkills.map((skillOption) => (
                        <option key={skillOption.id} value={skillOption.id}>
                          {skillOption.name} · {skillOption.category}
                        </option>
                      ))}
                    </select>
                    {selectedSkills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedSkills.map((skillId) => {
                          const skill = skillsById.get(skillId)
                          if (!skill) return null
                          return (
                            <Chip
                              key={skillId}
                              label={skill.name}
                              sub={skill.category}
                              onRemove={() => {
                                setSelectedSkills(
                                  selectedSkills.filter(
                                    (otherSkillId) => otherSkillId !== skillId,
                                  ),
                                )
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  skills: undefined,
                                }))
                              }}
                            />
                          )
                        })}
                      </div>
                    )}
                  </>
                </BuilderFormField>

                <BuilderFormField
                  labelId="field-layer-label"
                  label="Add personality layer"
                  htmlFor="layer-select"
                  errorId="field-layers-error"
                  errorMessage={fieldErrors.layers}
                  wrapControlsInGroup={false}
                >
                  <>
                    <select
                      key={layerSelectKey}
                      id="layer-select"
                      onChange={handleLayerSelect}
                      defaultValue=""
                      disabled={!selectedProfile || loading}
                      aria-invalid={fieldErrors.layers ? true : undefined}
                      aria-describedby={
                        fieldErrors.layers ? 'field-layers-error' : undefined
                      }
                      className={`${fieldClass} mt-1.5 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 ${
                        fieldErrors.layers ? builderNativeControlErrorClass : ''
                      }`}
                    >
                      <option value="" disabled>
                        {!selectedProfile
                          ? 'Select a base profile first…'
                          : 'Choose a layer to add…'}
                      </option>
                      {visibleLayers.map((layerOption) => (
                        <option key={layerOption.id} value={layerOption.id}>
                          {layerOption.name} · {layerOption.type}
                        </option>
                      ))}
                    </select>
                    {selectedLayers.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedLayers.map((layerId) => {
                          const layer = layersById.get(layerId)
                          if (!layer) return null
                          return (
                            <Chip
                              key={layerId}
                              label={layer.name}
                              sub={layer.type}
                              onRemove={() => {
                                setSelectedLayers(
                                  selectedLayers.filter(
                                    (otherLayerId) => otherLayerId !== layerId,
                                  ),
                                )
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  layers: undefined,
                                }))
                              }}
                            />
                          )
                        })}
                      </div>
                    )}
                  </>
                </BuilderFormField>

                <BuilderFormField
                  labelId="field-provider-label"
                  label="AI provider"
                  errorId="field-provider-error"
                  errorMessage={fieldErrors.provider}
                  hint="Required — pick one provider for this agent."
                  wrapControlsInGroup
                  controlGroupClassName="mt-2 flex flex-wrap gap-2"
                  groupShowsErrorOutline={Boolean(fieldErrors.provider)}
                >
                  {PROVIDERS.map((providerName) => {
                    const on = selectedProvider === providerName
                    return (
                      <button
                        key={providerName}
                        type="button"
                        onClick={() => {
                          setSelectedProvider(providerName)
                          setFieldErrors((prev) => ({
                            ...prev,
                            provider: undefined,
                          }))
                        }}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                          on
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {providerName}
                      </button>
                    )
                  })}
                </BuilderFormField>
              </div>
            )}
          </section>

          {/* ——— Preview & save column ——— */}
          <section
            className="flex flex-col gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50 sm:p-8"
            aria-labelledby="preview-heading"
          >
            <div>
              <h2
                id="preview-heading"
                className="text-lg font-bold text-slate-900"
              >
                Live preview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                This is how your agent reads before you save it to the library.
              </p>
            </div>

            <div className="flex flex-1 flex-col rounded-2xl border border-slate-100 bg-slate-50/80 p-5 sm:p-6">
              {/* Read-only summary of current builder selections */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Profile
                  </h3>
                  {selectedProfileObj ? (
                    <div className="mt-2 rounded-xl border border-white bg-white/90 p-4 shadow-sm">
                      <p className="font-semibold text-slate-900">
                        {selectedProfileObj.name}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {selectedProfileObj.description}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-500">
                      Select a profile card to see a summary here.
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Skills
                  </h3>
                  {data && selectedSkills.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedSkills.map((skillId) => {
                        const skill = skillsById.get(skillId)
                        if (!skill) return null
                        return (
                          <Chip
                            key={skillId}
                            label={skill.name}
                            sub={skill.category}
                            onRemove={() => {
                              setSelectedSkills(
                                selectedSkills.filter((otherSkillId) => otherSkillId !== skillId),
                              )
                              setFieldErrors((prev) => ({
                                ...prev,
                                skills: undefined,
                              }))
                            }}
                          />
                        )
                      })}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-500">
                      No skills yet—add them from the builder.
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Personality layers
                  </h3>
                  {data && selectedLayers.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedLayers.map((layerId) => {
                        const layer = layersById.get(layerId)
                        if (!layer) return null
                        return (
                          <Chip
                            key={layerId}
                            label={layer.name}
                            sub={layer.type}
                            onRemove={() => {
                              setSelectedLayers(
                                selectedLayers.filter((otherLayerId) => otherLayerId !== layerId),
                              )
                              setFieldErrors((prev) => ({
                                ...prev,
                                layers: undefined,
                              }))
                            }}
                          />
                        )
                      })}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-500">
                      Stack layers to shape tone and behavior.
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Provider
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    {selectedProvider || (
                      <span className="font-normal text-slate-500">
                        Not selected
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200/80 pt-6">
                <h3 className="text-sm font-bold text-slate-900">
                  Save to library
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Stored locally in your browser (localStorage). All fields below
                  are required. Names must be unique (case-insensitive).
                </p>
                {/* Save: aggregated validation summary (cross-field errors from handleSaveAgent) */}
                {Object.keys(fieldErrors).length > 0 ? (
                  <div
                    className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-900"
                    role="alert"
                  >
                    <p className="font-semibold">Fix before saving:</p>
                    <ul className="mt-1 list-inside list-disc space-y-0.5">
                      {fieldErrors.name ? (
                        <li>
                          <span className="font-medium">Name:</span>{' '}
                          {fieldErrors.name}
                        </li>
                      ) : null}
                      {fieldErrors.profile ? (
                        <li>
                          <span className="font-medium">Base profile:</span>{' '}
                          {fieldErrors.profile}
                        </li>
                      ) : null}
                      {fieldErrors.skills ? (
                        <li>
                          <span className="font-medium">Skills:</span>{' '}
                          {fieldErrors.skills}
                        </li>
                      ) : null}
                      {fieldErrors.layers ? (
                        <li>
                          <span className="font-medium">Layers:</span>{' '}
                          {fieldErrors.layers}
                        </li>
                      ) : null}
                      {fieldErrors.provider ? (
                        <li>
                          <span className="font-medium">Provider:</span>{' '}
                          {fieldErrors.provider}
                        </li>
                      ) : null}
                    </ul>
                  </div>
                ) : null}
                {/* Save: shows when a library preset is loaded for update-by-id */}
                {editingAgent && (
                  <div className="mt-3 flex flex-col gap-2 rounded-xl border border-indigo-200 bg-indigo-50/80 px-3 py-2.5 text-xs text-indigo-950 sm:flex-row sm:items-center sm:justify-between">
                    <span>
                      <span className="font-semibold">Editing:</span>{' '}
                      {editingAgent.name}
                      <span className="text-indigo-700">
                        {' '}
                        — Save updates this entry (same id).
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={resetBuilderForm}
                      className="shrink-0 self-start rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:self-auto"
                    >
                      New preset
                    </button>
                  </div>
                )}
                {/* Save row: agent name + primary action (spinner inside button while loading) */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                  <BuilderFormField
                    labelId="field-agent-name-label"
                    label={<span className="sr-only">Agent name</span>}
                    htmlFor="agent-name-input"
                    errorId="field-name-error"
                    errorMessage={fieldErrors.name}
                    wrapControlsInGroup={false}
                    errorPlacement="below-controls"
                    rootClassName="flex min-w-0 flex-1 flex-col gap-1"
                  >
                    <input
                      id="agent-name-input"
                      type="text"
                      placeholder="Agent display name…"
                      value={agentName}
                      onChange={(e) => {
                        setAgentName(e.target.value)
                        setFieldErrors((prev) => ({
                          ...prev,
                          name: undefined,
                        }))
                      }}
                      className={`${fieldClass} w-full ${
                        fieldErrors.name ? builderNativeControlErrorClass : ''
                      }`}
                      aria-invalid={fieldErrors.name ? true : undefined}
                      aria-describedby={
                        fieldErrors.name ? 'field-name-error' : undefined
                      }
                      disabled={loading}
                    />
                  </BuilderFormField>
                  <button
                    type="button"
                    onClick={handleSaveAgent}
                    disabled={loading}
                    className={`${btnPrimary} shrink-0 sm:w-auto`}
                  >
                    {loading ? (
                      <IconSpinner className="h-4 w-4" />
                    ) : (
                      <IconCheck className="h-4 w-4" />
                    )}
                    {editingAgentId ? 'Save changes' : 'Save agent'}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Saved presets grid — deferred chunk (below primary builder/preview) */}
        <Suspense
          fallback={
            <div
              className="mt-10 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-50/30 to-slate-50/50 p-6 sm:p-8"
              aria-hidden
            >
              <div className="h-7 w-52 animate-pulse rounded-lg bg-slate-200/80" />
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-xl bg-white/60"
                  />
                ))}
              </div>
            </div>
          }
        >
          <Library
            savedAgents={savedAgents}
            setConfirmDialog={setConfirmDialog}
            handleLoadAgent={handleLoadAgent}
            data={data}
          />
        </Suspense>
      </main>

      {/* Toasts only mount when needed; chunk loads on first toast */}
      {toast ? (
        <Suspense fallback={null}>
          <Toast variant={toast.variant} setToast={setToast} toast={toast} />
        </Suspense>
      ) : null}

      {/* Modal chunk loads when user opens confirm dialog */}
      {confirmDialog ? (
        <Suspense
          fallback={
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
              role="presentation"
              aria-busy="true"
              aria-label="Loading dialog"
            />
          }
        >
          <Modal
            confirmDialog={confirmDialog}
            setConfirmDialog={setConfirmDialog}
            handleClearAll={handleClearAll}
            handleDeleteAgent={handleDeleteAgent}
          />
        </Suspense>
      ) : null}

      {/* Used by the inline refetch progress bar at top of main */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  )
}

export default Home
