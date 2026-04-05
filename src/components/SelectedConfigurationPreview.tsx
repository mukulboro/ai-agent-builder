import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SelectedConfigurationPreview({
  data,
  selectedProfile,
  selectedSkills,
  setSelectedSkills,
  selectedLayers,
  setSelectedLayers,
  agentName,
  setAgentName,
  selectedProvider,
  handleSaveAgent,
}: {
  data: AgentData;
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
  handleSaveAgent: () => void;
}) {
  const profileObj = data?.agentProfiles.find((p) => p.id === selectedProfile);

  return (
    <section className="shrink grow basis-1/2 pl-4">
      <h2 className="mb-6 text-2xl font-bold">Current Agent Configuration</h2>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/30 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground m-0">
              Base Profile
            </h3>
            {profileObj && (
              <Badge variant="secondary" className="text-xs">
                {profileObj.name}
              </Badge>
            )}
          </div>
          {profileObj ? (
            <p className="text-sm leading-relaxed text-foreground m-0">
              {profileObj.description}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground italic m-0">
              No profile selected yet
            </p>
          )}
        </div>

        {/* Skills Section */}
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground m-0">
              Skills ({selectedSkills.length})
            </h3>
          </div>
          {selectedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedSkills.map((skillId) => {
                const skill = data.skills.find((s) => s.id === skillId);
                if (!skill) return null;
                return (
                  <div key={skillId} className="group">
                    <Badge
                      variant="default"
                      className="text-xs font-medium gap-1 pl-2 pr-1"
                    >
                      {skill.name}
                      <button
                        onClick={() =>
                          setSelectedSkills(
                            selectedSkills.filter((id) => id !== skillId),
                          )
                        }
                        className="ml-1 hover:opacity-70 transition-opacity text-xs font-bold"
                      >
                        ✕
                      </button>
                    </Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic m-0">
              No skills selected yet
            </p>
          )}
        </div>

        {/* Layers Section */}
        <div className="p-4 bg-purple/5 rounded-lg border border-purple/20 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground m-0">
              Personality Layers ({selectedLayers.length})
            </h3>
          </div>
          {selectedLayers.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedLayers.map((layerId) => {
                const layer = data.layers.find((l) => l.id === layerId);
                if (!layer) return null;
                return (
                  <div key={layerId} className="group">
                    <Badge
                      variant="outline"
                      className="text-xs font-medium gap-1 pl-2 pr-1"
                    >
                      {layer.name}
                      <button
                        onClick={() =>
                          setSelectedLayers(
                            selectedLayers.filter((id) => id !== layerId),
                          )
                        }
                        className="ml-1 hover:opacity-70 transition-opacity text-xs font-bold"
                      >
                        ✕
                      </button>
                    </Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic m-0">
              No layers selected yet
            </p>
          )}
        </div>

        {/* Provider Section */}
        <div className="p-4 bg-accent/10 rounded-lg border border-accent/30 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground m-0">
              AI Provider
            </h3>
            {selectedProvider && (
              <Badge variant="default" className="text-xs">
                {selectedProvider}
              </Badge>
            )}
          </div>
          {!selectedProvider && (
            <p className="text-sm text-muted-foreground italic m-0">
              No provider selected yet
            </p>
          )}
        </div>

        {/* Save Agent Section */}
        <Separator className="my-4" />

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Save This Agent
          </h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter agent name..."
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <Button onClick={handleSaveAgent} className="whitespace-nowrap">
              Save Agent
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
