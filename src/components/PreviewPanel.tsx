import type { AgentData } from "../types";

interface Props {
  data: AgentData;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  removeSkill: (id: string) => void;
  removeLayer: (id: string) => void;
}

export default function PreviewPanel({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  removeSkill,
  removeLayer,
}: Props) {
  const profile = data.agentProfiles.find(
    (profileItem) => profileItem.id === selectedProfile,
  );

  return (
    <section className="panel p-5 md:p-6 ">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">Live Preview</h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {selectedSkills.length + selectedLayers.length} components
        </span>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
          Profile
        </p>
        <h3 className="mt-2 text-base font-semibold text-slate-900">
          {profile?.name || "No profile selected"}
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          {profile?.description ||
            "Pick a profile to define the primary role and responsibilities."}
        </p>
      </div>

      <div className="mt-5">
        <h3 className="section-title">Skills</h3>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {selectedSkills.map((id) => {
            const skill = data.skills.find((item) => item.id === id);
            return (
              <button
                key={id}
                onClick={() => removeSkill(id)}
                className="tag-button"
                type="button"
              >
                <span>{skill?.name}</span>
                <span className="tag-remove">x</span>
              </button>
            );
          })}
          {selectedSkills.length === 0 && (
            <div className="empty-state">No skills selected yet.</div>
          )}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="section-title">Layers</h3>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {selectedLayers.map((id) => {
            const layer = data.layers.find((item) => item.id === id);
            return (
              <button
                key={id}
                onClick={() => removeLayer(id)}
                className="tag-button"
                type="button"
              >
                <span>{layer?.name}</span>
                <span className="tag-remove">x</span>
              </button>
            );
          })}
          {selectedLayers.length === 0 && (
            <div className="empty-state">No layers selected yet.</div>
          )}
        </div>
      </div>
    </section>
  );
}
