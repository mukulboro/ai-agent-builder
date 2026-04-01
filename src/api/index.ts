import { getAgentProfiles } from "./AgentProfilesData";
import { getSkills } from "./SkillsData";
import { getLayers } from "./LayersData";
import type { AgentData } from "../types";

export const getAgentData = async (): Promise<AgentData> => {
  const [agentProfiles, skills, layers] = await Promise.all([
    getAgentProfiles(),
    getSkills(),
    getLayers(),
  ]);

  return {
    agentProfiles,
    skills,
    layers,
  };
};
