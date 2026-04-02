import { useState, useEffect } from "react";
import { useAgentData } from "./hooks/useAgentData";
import { useSavedAgents } from "./hooks/useSavedAgents";
import DragDropBuilder from "./components/DragDropBuilder";
import PreviewPanel from "./components/PreviewPanel";
import SavedAgentsPanel from "./components/SavedAgentsPanel";
import Toast from "./components/Toast";
import NavigationBar from "./components/NavigationBar";
import AboutMeSection from "./components/AboutMeSection";
import type { SavedAgent } from "./types";
import AppLayout from "./components/AppLayout";
import { useToast } from "./hooks/useToast";

const PROVIDERS = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Azure OpenAI",
  "Self-hosted",
];

const ABOUT_ME = {
  name: "Md. Mahfujul Haque Siyem",
  role: "Frontend Engineer",
  bio: "I build clean and high-performance React interfaces focused on strong UX, maintainable architecture, and real business outcomes.",
  cvPath: "/cv.pdf",
  portfolioLinks: [
    { label: "GitHub", url: "https://github.com/msiyem" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/mdmahfujulhaquesiyem/",
    },
    {
      label: "Portfolio Website",
      url: "https://msiyem.github.io/portfolio-me/",
    },
  ],
};

const areArraysEqual = (a: string[], b: string[]) =>
  a.length === b.length && a.every((item, index) => item === b[index]);

const areBlueprintsEqual = (left: SavedAgent, right: SavedAgent) =>
  left.name === right.name &&
  left.profileId === right.profileId &&
  (left.provider || "") === (right.provider || "") &&
  areArraysEqual(left.skillIds, right.skillIds) &&
  areArraysEqual(left.layerIds, right.layerIds);

function App() {
  const { data, loading, error } = useAgentData();
  const { savedAgents, saveAgents } = useSavedAgents();

  const [selectedProfile, setSelectedProfile] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [selectedProvider, setSelectedProvider] = useState("");
  const [agentName, setAgentName] = useState("");
  const [loadedAgentIndex, setLoadedAgentIndex] = useState<number | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    message: string;
    onConfirm: () => void;
  } | null>(null);
  const { toast, showToast, hideToast } = useToast();

  const [sessionTime, setSessionTime] = useState(0);
  const [validationErrors, setValidationErrors] = useState<{
    agentName?: string;
    selectedProfile?: string;
    selectedProvider?: string;
  }>({});

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentDraft: SavedAgent = {
    name: agentName,
    profileId: selectedProfile,
    skillIds: selectedSkills,
    layerIds: selectedLayers,
    provider: selectedProvider,
  };

  const loadedBlueprint =
    loadedAgentIndex !== null ? (savedAgents[loadedAgentIndex] ?? null) : null;

  const isLoadedBlueprintDirty = loadedBlueprint
    ? !areBlueprintsEqual(currentDraft, loadedBlueprint)
    : false;

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log(`[Analytics] ${agentName || "Unnamed agent"}`);
    }, 8000);

    return () => clearInterval(interval);
  }, [agentName]);

  const openConfirm = (message: string, onConfirm: () => void) => {
    setConfirmDialog({ message, onConfirm });
  };

  const closeConfirm = () => {
    setConfirmDialog(null);
  };

  const resetBuilder = () => {
    setAgentName("");
    setSelectedProfile("");
    setSelectedProvider("");
    setSelectedSkills([]);
    setSelectedLayers([]);
    setLoadedAgentIndex(null);
  };

  const saveAgent = () => {
    const errors: typeof validationErrors = {};

    if (!agentName.trim()) errors.agentName = "Agent Name is required";
    if (!selectedProfile) errors.selectedProfile = "Agent Profile is required";
    if (!selectedProvider)
      errors.selectedProvider = "Model Provider is required";

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    };

    if (loadedAgentIndex !== null) {
      if (!isLoadedBlueprintDirty) return;

      const updatedAgents = savedAgents.map((agent, index) =>
        index === loadedAgentIndex ? newAgent : agent,
      );
      saveAgents(updatedAgents);
      showToast("Blueprint updated successfully.", "success");
      resetBuilder();
      return;
    }

    const updatedAgents = [...savedAgents, newAgent];
    saveAgents(updatedAgents);
    showToast("Blueprint saved successfully.", "success");
    setLoadedAgentIndex(updatedAgents.length - 1);
  };

  const applyLoadedAgent = (a: SavedAgent, index: number) => {
    setSelectedProfile(a.profileId);
    setSelectedSkills(a.skillIds);
    setSelectedLayers(a.layerIds);
    setSelectedProvider(a.provider || "");
    setAgentName(a.name);
    setLoadedAgentIndex(index);
  };

  const loadAgent = (a: SavedAgent, index: number) => {
    if (
      loadedAgentIndex !== null &&
      loadedAgentIndex !== index &&
      isLoadedBlueprintDirty
    ) {
      openConfirm(
        "Current loaded blueprint has unsaved changes. Continue loading another blueprint?",
        () => applyLoadedAgent(a, index),
      );
      return;
    }

    applyLoadedAgent(a, index);
  };

  const unloadAgent = () => {
    if (!loadedBlueprint) return;

    if (isLoadedBlueprintDirty) {
      openConfirm(
        "Unload this blueprint and reset the builder? Unsaved changes will be cleared.",
        resetBuilder,
      );
      return;
    }

    resetBuilder();
  };

  const deleteAgent = (i: number) => {
    const updated = savedAgents.filter((_, idx) => idx !== i);
    saveAgents(updated);

    setLoadedAgentIndex((prev) => {
      if (prev === null) return null;
      if (prev === i) return null;
      if (prev > i) return prev - 1;
      return prev;
    });
  };

  const selectedProfileData = data?.agentProfiles.find(
    (profile) => profile.id === selectedProfile,
  );
  const saveButtonLabel =
    loadedAgentIndex !== null && isLoadedBlueprintDirty
      ? "Save Changes"
      : "Save Blueprint";
  const isSaveDisabled = loadedAgentIndex !== null && !isLoadedBlueprintDirty;

  const removeSkill = (id: string) =>
    setSelectedSkills((prev) => prev.filter((s) => s !== id));
  const removeLayer = (id: string) =>
    setSelectedLayers((prev) => prev.filter((l) => l !== id));

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!data) return <p>No data</p>;

  return (
    <AppLayout>
      <NavigationBar
        sessionTime={sessionTime}
        savedAgentsCount={savedAgents.length}
        onNavigate={scrollToSection}
      />

      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <h3 className="text-base font-semibold text-slate-900">
              Confirm Action
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {confirmDialog.message}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="btn-secondary"
                onClick={closeConfirm}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  confirmDialog.onConfirm();
                  closeConfirm();
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={hideToast} />

      <section id="agent-config" className="p-5 md:p-8 scroll-mt-20">
        <div className="panel p-5">
          <div className="flex flex-wrap items-start justify-between gap-4 ">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Builder Studio
              </p>
              <h1 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">
                Design Your AI Agent
              </h1>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">
                Configure identity and model provider, then curate capabilities
                with guided selections. The preview updates instantly to help
                you validate final behavior.
              </p>
            </div>

            <div className="grid min-w-[220px] gap-2 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Saved blueprints</span>
                <strong className="text-slate-900">{savedAgents.length}</strong>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Session runtime</span>
                <strong className="text-slate-900">
                  {Math.floor(sessionTime / 60)}m {sessionTime % 60}s
                </strong>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <label className="field-group">
              <span className="field-label">Agent Name</span>
              <input
                value={agentName}
                onChange={(event) => setAgentName(event.target.value)}
                placeholder="e.g. Revenue Strategist"
                className="field-control"
              />
              {validationErrors.agentName && (
                <span className="mt-1 text-xs text-rose-600 font-medium">
                  {validationErrors.agentName}
                </span>
              )}
            </label>

            <label className="field-group">
              <span className="field-label">Agent Profile</span>
              <select
                value={selectedProfile}
                onChange={(event) => setSelectedProfile(event.target.value)}
                className="field-control"
              >
                <option value="">Select profile</option>
                {data.agentProfiles.map((profile) => (
                  <option key={profile.id} value={profile.id}>
                    {profile.name}
                  </option>
                ))}
              </select>
              {validationErrors.selectedProfile && (
                <span className="mt-1 text-xs text-rose-600 font-medium">
                  {validationErrors.selectedProfile}
                </span>
              )}
            </label>

            <label className="field-group">
              <span className="field-label">Model Provider</span>
              <select
                value={selectedProvider}
                onChange={(event) => setSelectedProvider(event.target.value)}
                className="field-control"
              >
                <option value="">Select provider</option>
                {PROVIDERS.map((provider) => (
                  <option key={provider} value={provider}>
                    {provider}
                  </option>
                ))}
              </select>
              {validationErrors.selectedProvider && (
                <span className="mt-1 text-xs text-rose-600 font-medium">
                  {validationErrors.selectedProvider}
                </span>
              )}
            </label>

            <div className="field-group justify-end">
              <span className="field-label">Actions</span>
              <button
                type="button"
                onClick={saveAgent}
                className="btn-primary"
                disabled={isSaveDisabled}
              >
                {saveButtonLabel}
              </button>
            </div>
          </div>

          {selectedProfileData && (
            <div className="mt-4 rounded-xl border border-emerald-200/70 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-900">
              <strong className="mr-2">{selectedProfileData.name}:</strong>
              {selectedProfileData.description}
            </div>
          )}
        </div>
      </section>

      <div id="capabilities" className="space-y-5 p-5 md:p-8 scroll-mt-20">
        <DragDropBuilder
          data={data}
          selectedSkills={selectedSkills}
          setSelectedSkills={setSelectedSkills}
          selectedLayers={selectedLayers}
          setSelectedLayers={setSelectedLayers}
        />

        <div id="preview" className="scroll-mt-20 ">
          <PreviewPanel
            data={data}
            selectedProfile={selectedProfile}
            selectedSkills={selectedSkills}
            selectedLayers={selectedLayers}
            removeSkill={removeSkill}
            removeLayer={removeLayer}
          />
        </div>

        <div id="saved-blueprints">
          <SavedAgentsPanel
            agents={savedAgents}
            data={data}
            onLoad={loadAgent}
            onUnload={unloadAgent}
            onDelete={deleteAgent}
            loadedIndex={loadedAgentIndex}
            loadedIsDirty={isLoadedBlueprintDirty}
          />
        </div>
      </div>

      <AboutMeSection
        name={ABOUT_ME.name}
        role={ABOUT_ME.role}
        bio={ABOUT_ME.bio}
        cvPath={ABOUT_ME.cvPath}
        portfolioLinks={ABOUT_ME.portfolioLinks}
      />

      <footer id="footer" className="">
        <div className="glass-panel border border-white/70 px-4 py-4 shadow-[0_14px_40px_rgba(15,23,42,0.08)] md:px-6 md:py-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                AI Agent Builder
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Build, preview, and save production-ready agent blueprints.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs text-slate-600 md:min-w-[320px]">
              <div className="rounded-sm border border-slate-200/80 bg-white/80 px-3 py-2 text-center">
                <p className="text-xm font-semibold text-slate-900">
                  {data.agentProfiles.length}
                </p>
                <p>Profiles</p>
              </div>
              <div className="rounded-sm border border-slate-200/80 bg-white/80 px-3 py-2 text-center">
                <p className="text-xm font-semibold text-slate-900">
                  {data.skills.length}
                </p>
                <p>Skills</p>
              </div>
              <div className="rounded-sm border border-slate-200/80 bg-white/80 px-3 py-2 text-center">
                <p className="text-xm font-semibold text-slate-900">
                  {data.layers.length}
                </p>
                <p>Layers</p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Session duration: {Math.floor(sessionTime / 60)}m{" "}
              {sessionTime % 60}s
            </p>
            <p>© {new Date().getFullYear()} Agent Builder Workspace</p>
          </div>
        </div>
      </footer>
    </AppLayout>
  );
}

export default App;
