export const PROVIDERS = [
  "Claude",
  "ChatGPT",
  "Gemini",
  "DeepSeek",
  "Kimi",
] as const;

export type Provider = (typeof PROVIDERS)[number];