import type { AgentProfile } from "../types";

const AgentProfilesData = [
  {
    id: "p1",
    name: "Assistant",
    description: "A helpful general-purpose assistant that adapts to any task.",
  },
  {
    id: "p2",
    name: "Analyst",
    description:
      "Data-driven thinker that produces structured insights and reports.",
  },
  {
    id: "p3",
    name: "Creative",
    description: "Imaginative collaborator for writing, ideation, and design.",
  },
  {
    id: "p4",
    name: "Engineer",
    description:
      "Technical expert specializing in code, systems, and architecture.",
  },
  {
    id: "p5",
    name: "Coach",
    description: "Motivating guide for personal growth, habits, and learning.",
  },
];

export const getAgentProfiles = async (): Promise<AgentProfile[]> => {
  await new Promise((r) => setTimeout(r, 300));
  return AgentProfilesData;
};
