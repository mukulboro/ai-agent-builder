import React, { useState } from "react";
import { useFetch } from "../hooks/useFetchAPi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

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
  const [clearDialogOpen, setClearDialogOpen] = useState(false);

  const handleClearAll = () => {
    setSavedAgents([]);
    localStorage.removeItem("savedAgents");
    setClearDialogOpen(false);
  };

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

            <Dialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive">Clear All</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Clear All Saved Agents</DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. All {savedAgents.length} saved
                    agent
                    {savedAgents.length !== 1 ? "s" : ""} will be permanently
                    deleted.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2">
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button variant="destructive" onClick={handleClearAll}>
                    Delete All
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <Separator className="my-4" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedAgents.map((agent, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader className="pb-3">
                  <CardTitle className="line-clamp-1">{agent.name}</CardTitle>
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
                </CardHeader>

                <Separator className="my-0" />

                <div className="px-6 py-4 space-y-3 flex-1">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground font-medium">
                        Skills:
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {agent.skillIds?.length || 0}
                      </Badge>
                    </div>
                    {agent.skillIds && agent.skillIds.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {agent.skillIds.slice(0, 3).map((skillId) => (
                          <Badge
                            key={skillId}
                            variant="outline"
                            className="text-xs whitespace-nowrap"
                          >
                            {data?.skills.find((s) => s.id === skillId)?.name}
                          </Badge>
                        ))}
                        {agent.skillIds.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{agent.skillIds.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground font-medium">
                        Layers:
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {agent.layerIds?.length || 0}
                      </Badge>
                    </div>
                    {agent.layerIds && agent.layerIds.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {agent.layerIds.slice(0, 3).map((layerId) => (
                          <Badge
                            key={layerId}
                            variant="outline"
                            className="text-xs whitespace-nowrap"
                          >
                            {data?.layers.find((l) => l.id === layerId)?.name}
                          </Badge>
                        ))}
                        {agent.layerIds.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{agent.layerIds.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  {agent.provider && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground font-medium">
                        Provider:
                      </span>
                      <Badge variant="default" className="text-xs">
                        {agent.provider}
                      </Badge>
                    </div>
                  )}
                </div>

                <Separator className="my-0" />

                <div className="flex gap-2 p-4">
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
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
