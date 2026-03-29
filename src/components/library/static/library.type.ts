import type { AgentData, AgentProfile, SavedAgent } from "../../../helper/common.type";

export type LibraryProps = {
    savedAgents: SavedAgent[]
    setConfirmDialog: (confirmDialog: { kind: "clear"; } | { kind: "delete"; agent: SavedAgent; } | null) => void;
    handleLoadAgent: (agent: SavedAgent) => void;
    data: AgentData | null;
    agentProfiles?: AgentProfile[];
}