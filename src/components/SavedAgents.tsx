import React from "react";
import { useFetch } from "../hooks/useFetchAPi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SavedAgents({
  savedAgents,
  setSavedAgents,
  handleLoadAgent,
  handleDeleteAgent,
}: {
  savedAgents: SavedAgent[];
  setSavedAgents: React.Dispatch<React.SetStateAction<SavedAgent[]>>;
  handleLoadAgent: (agent: SavedAgent) => void;
  handleDeleteAgent: (indexToRemove: number) => void;
}) {
  const { data } = useFetch();

  return (
    <div>
      {/* Saved Agents Section */}
      {savedAgents.length > 0 && (
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold m-0">Saved Agents</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {savedAgents.length} agent{savedAgents.length !== 1 ? "s" : ""}{" "}
                saved
              </p>
            </div>
            <Button
              onClick={() => {
                if (
                  confirm("Are you sure you want to clear all saved agents?")
                ) {
                  setSavedAgents([]);
                  localStorage.removeItem("savedAgents");
                }
              }}
              variant="destructive"
            >
              Clear All
            </Button>
          </div>

          <Separator className="my-4" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedAgents.map((agent, index) => (
              <div
                key={index}
                className="p-4 bg-card rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold m-0 text-foreground line-clamp-1">
                    {agent.name}
                  </h3>
                  {data?.agentProfiles.find(
                    (p) => p.id === agent.profileId,
                  ) && (
                    <Badge variant="secondary" className="text-xs w-fit">
                      {
                        data.agentProfiles.find((p) => p.id === agent.profileId)
                          ?.name
                      }
                    </Badge>
                  )}
                </div>

                <Separator className="my-2" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Skills:</span>
                    {agent.skillIds?.map((skillId) => (
                      <Badge
                        key={skillId}
                        variant="outline"
                        className="text-xs"
                      >
                        {data?.skills.find((s) => s.id === skillId)?.name}
                      </Badge>
                    ))}
                    <Badge variant="outline" className="text-xs">
                      {agent.skillIds?.length || 0}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Layers:</span>
                    {agent.layerIds?.map((layerId) => (
                      <Badge
                        key={layerId}
                        variant="outline"
                        className="text-xs"
                      >
                        {data?.layers.find((l) => l.id === layerId)?.name}
                      </Badge>
                    ))}
                    <Badge variant="outline" className="text-xs">
                      {agent.layerIds?.length || 0}
                    </Badge>
                  </div>
                  {agent.provider && (
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Provider:</span>
                      <Badge variant="default" className="text-xs">
                        {agent.provider}
                      </Badge>
                    </div>
                  )}
                </div>

                <Separator className="my-2" />

                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => handleLoadAgent(agent)}
                    variant="default"
                    size="sm"
                    className="flex-1"
                  >
                    Load
                  </Button>
                  <Button
                    onClick={() => handleDeleteAgent(index)}
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
