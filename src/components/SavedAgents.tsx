import React from "react";
import { useFetch } from "../hooks/useFetchAPi";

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
      {/* Bottom Panel: Saved Agents */}
      {savedAgents.length > 0 && (
        <section className="p-6 bg-agent-card-bg rounded-lg">
          <div
            className="flex justify-between items-center mb-4"
          
          >
            <h2 className="text-xl font-bold m-0">Saved Agents</h2>
            <button
              onClick={() => {
                if (
                  confirm("Are you sure you want to clear all saved agents?")
                ) {
                  setSavedAgents([]);
                  localStorage.removeItem("savedAgents");
                }
              }}
              className="px-4 py-2 bg-red-600 text-white border-none rounded-md cursor-pointer"

            >
              Clear All
            </button>
          </div>
          <div className="flex gap-4 flex-wrap">
            {savedAgents.map((agent, index) => (
              <div
                key={index}
                className="p-4 bg-white rounded-lg border border-blue-200 shadow-sm"
              
              >
                <h3 className="text-lg font-semibold mt-0 text-foreground" >
                  {agent.name}
                </h3>
                <p className="my-2 mx-0 font-sm">
                  <strong>Profile:</strong>{" "}
                  {data?.agentProfiles.find((p) => p.id === agent.profileId)
                    ?.name || "None Selected"}
                </p>
                <p className="my-2 mx-0 font-sm">
                  <strong>Skills:</strong> {agent.skillIds?.length || 0}{" "}
                  included
                </p>
                <p className="my-2 mx-0 font-sm">
                  <strong>Layers:</strong> {agent.layerIds?.length || 0}{" "}
                  included
                </p>
                <p className="my-2 mx-0 font-sm">
                  <strong>Provider:</strong> {agent.provider || "None"}
                </p>
                <div
                  className="flex gap-2 mt-4"
                >
                  <button
                    onClick={() => handleLoadAgent(agent)}
                    className="px-4 py-2 bg-blue-600 text-white border-none rounded-md cursor-pointer"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => handleDeleteAgent(index)}
                    className="px-4 py-2 bg-red-600 text-white border-none rounded-md cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
