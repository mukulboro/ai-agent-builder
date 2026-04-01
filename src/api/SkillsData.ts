import type { Skill } from "../types";

const SkillsData: Skill[] = [
  {
    id: "s1",
    name: "Web Search",
    category: "Research",
    description: "Browse and retrieve live web content.",
  },
  {
    id: "s2",
    name: "Code Execution",
    category: "Engineering",
    description: "Run and test code snippets in a sandbox.",
  },
  {
    id: "s3",
    name: "Data Analysis",
    category: "Analytics",
    description: "Process and visualize datasets.",
  },
  {
    id: "s4",
    name: "Image Generation",
    category: "Creative",
    description: "Create images from text prompts.",
  },
  {
    id: "s5",
    name: "Document Parsing",
    category: "Research",
    description: "Extract structured info from PDFs and docs.",
  },
  {
    id: "s6",
    name: "Email Drafting",
    category: "Communication",
    description: "Compose professional emails.",
  },
  {
    id: "s7",
    name: "SQL Queries",
    category: "Engineering",
    description: "Write and optimize database queries.",
  },
  {
    id: "s8",
    name: "Summarization",
    category: "Research",
    description: "Condense long content into key points.",
  },
];

export const getSkills = async (): Promise<Skill[]> => {
  await new Promise((r) => setTimeout(r, 300));
  return SkillsData;
};
