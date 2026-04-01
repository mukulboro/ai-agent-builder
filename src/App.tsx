import { useEffect } from "react";
import GLOBAL_STYLES from "./style";
import { useFetchData } from "./hooks/useFetchData";
import { usePersistence } from "./hooks/usePersistence";
import { useDraftAgent } from "./hooks/useDraftAgent";
import { useDragDrop } from "./hooks/useDragDrop";
import { Header } from "./components/Header";
import { Palette } from "./components/sections/Palette";
import { Compose } from "./components/sections/Compose";
import { Preview } from "./components/sections/Preview";
import { SavedAgents } from "./components/sections/SavedAgents";

export default function App() {
  const { data, loading, error, fetch } = useFetchData();
  const { savedAgents, saveAgent, deleteAgent, clearAll } = usePersistence();
  const {
    draft,
    setProfile,
    addSkill,
    removeSkill,
    addLayer,
    removeLayer,
    setProvider,
    setName,
    loadAgent,
  } = useDraftAgent();
  const {
    dragOver,
    handleDragStart,
    handleDragOverSkills,
    handleDragOverLayers,
    handleDragLeave,
    handleDropSkills,
    handleDropLayers,
  } = useDragDrop();

  // Analytics: log draft name every 8 seconds
  useEffect(() => {
    const id = setInterval(() => {
      console.log(
        draft.agentName
          ? `[Analytics] Draft: "${draft.agentName}"`
          : "[Analytics] Unnamed draft in progress…",
      );
    }, 8_000);
    return () => clearInterval(id);
  }, [draft.agentName]);

  // Derived data
  const activeProfile = data?.agentProfiles.find(
    (p) => p.id === draft.profileId,
  );
  const availableSkills =
    data?.skills.filter((s) => !draft.skillIds.includes(s.id)) ?? [];
  const availableLayers =
    data?.layers.filter((l) => !draft.layerIds.includes(l.id)) ?? [];
  const chosenSkills =
    data?.skills.filter((s) => draft.skillIds.includes(s.id)) ?? [];
  const chosenLayers =
    data?.layers.filter((l) => draft.layerIds.includes(l.id)) ?? [];

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      {/* Grid background */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `
          linear-gradient(rgba(124,106,247,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,106,247,0.04) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: "100vh",
        }}
      >
        <Header loading={loading} error={error} onReload={fetch} />

        <main
          style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1px",
            background: "var(--border)",
            margin: "1.1rem 2.5rem 1.5rem",
            border: "1px solid var(--border)",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
          }}
        >
          <Palette
            loading={loading}
            data={data}
            draft={draft}
            availableSkills={availableSkills}
            availableLayers={availableLayers}
            onSelectProfile={setProfile}
            onAddSkill={addSkill}
            onAddLayer={addLayer}
            onDragStart={handleDragStart}
          />

          <Compose
            draft={draft}
            chosenSkills={chosenSkills}
            chosenLayers={chosenLayers}
            dragOver={dragOver}
            onSetProvider={setProvider}
            onDragOverSkills={handleDragOverSkills}
            onDragOverLayers={handleDragOverLayers}
            onDragLeave={handleDragLeave}
            onDropSkills={handleDropSkills}
            onDropLayers={handleDropLayers}
            onRemoveSkill={removeSkill}
            onRemoveLayer={removeLayer}
          />

          <Preview
            draft={draft}
            activeProfile={activeProfile}
            chosenSkills={chosenSkills}
            chosenLayers={chosenLayers}
            onSetName={setName}
            onSaveAgent={saveAgent}
          />

          {savedAgents.length > 0 && (
            <SavedAgents
              savedAgents={savedAgents}
              data={data}
              onLoadAgent={loadAgent}
              onDeleteAgent={deleteAgent}
              onClearAll={clearAll}
            />
          )}
        </main>
      </div>
    </>
  );
}
