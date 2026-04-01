import type { Layer } from "../types";

const LayersData: Layer[] = [
  {
    id: "l1",
    name: "Concise",
    type: "Tone",
    description: "Always replies in brief, direct language.",
  },
  {
    id: "l2",
    name: "Formal",
    type: "Tone",
    description: "Uses professional, structured communication.",
  },
  {
    id: "l3",
    name: "Empathetic",
    type: "Personality",
    description: "Responds with warmth and understanding.",
  },
  {
    id: "l4",
    name: "Skeptical",
    type: "Personality",
    description: "Questions assumptions and probes deeply.",
  },
  {
    id: "l5",
    name: "Step-by-Step",
    type: "Reasoning",
    description: "Breaks every problem into ordered steps.",
  },
  {
    id: "l6",
    name: "Chain-of-Thought",
    type: "Reasoning",
    description: "Shows full reasoning before drawing conclusions.",
  },
];

export const getLayers = async (): Promise<Layer[]> => {
  await new Promise((r) => setTimeout(r, 300));
  return LayersData;
};
