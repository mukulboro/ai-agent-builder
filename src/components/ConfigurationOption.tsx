import React from "react";
import { useFetch } from "../hooks/useFetchAPi";
import ProfileSelector from "./ProfileSelector";
import SkillsSelector from "./SkillsSelector";
import LayersSelector from "./LayerSelector";
import ProvidersSelector from "./ProviderSelector";
import SelectedConfigurationPreview from "./SelectedConfigurationPreview";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function ConfigurationOption({
  savedAgents,
  setSavedAgents,
  selectedProfile,
  setSelectedProfile,
  selectedSkills,
  setSelectedSkills,
  selectedLayers,
  setSelectedLayers,
  agentName,
  setAgentName,
  selectedProvider,
  setSelectedProvider,
}: {
  savedAgents: SavedAgent[];
  setSavedAgents: React.Dispatch<React.SetStateAction<SavedAgent[]>>;
  selectedProfile: string;
  setSelectedProfile: React.Dispatch<string>;
  selectedSkills: string[];
  setSelectedSkills: React.Dispatch<string[]>;
  selectedLayers: string[];
  setSelectedLayers: React.Dispatch<string[]>;
  agentName: string;
  setAgentName: React.Dispatch<string>;
  selectedProvider: string;
  setSelectedProvider: React.Dispatch<string>;
}) {
  const { data, loading, error } = useFetch();

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      toast.error("Agent name cannot be empty.");
      return;
    }

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    };

    const updatedAgents = [...savedAgents, newAgent];
    setSavedAgents(updatedAgents);
    localStorage.setItem("savedAgents", JSON.stringify(updatedAgents));
    setAgentName("");
    toast.success(`Agent "${newAgent.name}" saved successfully!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left pane: Selections */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Configuration Options</h2>
          <p className="text-sm text-muted-foreground">
            Build and customize your AI agent from the ground up
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3 items-start">
            <span className="text-destructive text-lg font-bold leading-none mt-0.5">
              ✕
            </span>
            <div className="text-sm text-destructive">{error}</div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg flex gap-3 items-center">
            <span className="inline-block w-4 h-4 border-2 border-secondary border-t-transparent rounded-full animate-spin shrink-0"></span>
            <span className="text-sm text-secondary-foreground">
              Fetching configuration data... (1-3 seconds)
            </span>
          </div>
        )}

        {/* Empty State */}
        {!data && !loading && !error && (
          <div className="p-6 bg-muted/50 border border-dashed border-muted-foreground/20 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">No data loaded yet.</p>
          </div>
        )}

        {/* Selectors */}
        {data && !loading && (
          <div className="space-y-4">
            <ProfileSelector
              profiles={data.agentProfiles}
              selectedProfile={selectedProfile}
              setSelectedProfile={setSelectedProfile}
            />

            <Separator className="opacity-50" />

            <SkillsSelector
              skills={data.skills}
              selectedSkills={selectedSkills}
              setSelectedSkills={setSelectedSkills}
            />

            <Separator className="opacity-50" />

            <LayersSelector
              Layers={data.layers}
              selectedLayers={selectedLayers}
              setSelectedLayers={setSelectedLayers}
            />

            <Separator className="opacity-50" />

            <ProvidersSelector
              selectedProvider={selectedProvider}
              setSelectedProvider={setSelectedProvider}
            />
          </div>
        )}
      </section>

      {/* Divider */}
      <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-border to-transparent translate-x-[-0.5px]"></div>

      {/* Right pane: Selected configuration preview */}
      {data && (
        <section>
          <SelectedConfigurationPreview
            data={data}
            selectedProfile={selectedProfile}
            setSelectedProfile={setSelectedProfile}
            selectedSkills={selectedSkills}
            setSelectedSkills={setSelectedSkills}
            selectedLayers={selectedLayers}
            setSelectedLayers={setSelectedLayers}
            agentName={agentName}
            setAgentName={setAgentName}
            selectedProvider={selectedProvider}
            setSelectedProvider={setSelectedProvider}
            handleSaveAgent={handleSaveAgent}
          />
        </section>
      )}
    </div>
  );
}
