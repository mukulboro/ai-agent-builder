import type { ProviderOption } from '../types'

export const PROVIDERS: ProviderOption[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    tagline: 'Generalist',
    description: 'Balanced reasoning, multimodal support, and strong instruction following.',
    accent: 'var(--accent-coral)',
  },
  {
    id: 'claude',
    name: 'Claude',
    tagline: 'Long-context',
    description: 'Strong at long-form analysis, editing, and document-heavy workflows.',
    accent: 'var(--accent-gold)',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    tagline: 'Workspace-native',
    description: 'Useful when the agent needs fast retrieval and broad ecosystem integration.',
    accent: 'var(--accent-emerald)',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    tagline: 'Reasoning-first',
    description: 'Optimized for analytical workloads and code-heavy task execution.',
    accent: 'var(--accent-cyan)',
  },
  {
    id: 'kimi',
    name: 'Kimi',
    tagline: 'Research-heavy',
    description: 'Designed for longer sessions that involve synthesis across many sources.',
    accent: 'var(--accent-violet)',
  },
]
