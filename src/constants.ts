// Centralized icon and accent-color mappings

export const PROVIDERS = ['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'] as const

export const SKILL_ICONS: Record<string, string> = {
  sk_search: '🔍', sk_code: '⚡', sk_db: '🗃️', sk_email: '📧',
  sk_calendar: '📅', sk_pdf_parse: '📄', sk_image_gen: '🎨',
  sk_data_analysis: '📊', sk_translate: '🌐', sk_web_scrape: '🕸️',
  sk_git: '🔀', sk_social: '📱',
}

export const LAYER_ICONS: Record<string, string> = {
  ly_cot: '🧠', ly_reflexion: '🔄', ly_sarcasm: '😏', ly_pirate: '🏴‍☠️',
  ly_memory: '💾', ly_empathetic: '❤️', ly_fact_checker: '✅',
  ly_concise: '✂️', ly_multi_agent: '👥', ly_code_optimizer: '⚙️',
  ly_shakespeare: '🎭', ly_markdown: '📝',
}

export const PROVIDER_ICONS: Record<string, string> = {
  Gemini: '✨', ChatGPT: '🤖', Kimi: '🦊', Claude: '🧩', DeepSeek: '🔬',
}

export const PROFILE_ICONS: Record<string, string> = {
  profile_1: '🎧', profile_2: '💻', profile_3: '📈', profile_4: '✍️',
  profile_5: '💼', profile_6: '💰', profile_7: '👔', profile_8: '🛠️',
  profile_9: '⚖️', profile_10: '🎨',
}

export function getSkillAccent(category: string): string {
  return category === 'information' ? 'cyan' : 'purple'
}

export function getLayerAccent(type: string): string {
  switch (type) {
    case 'reasoning': return 'green'
    case 'personality': return 'pink'
    case 'context': return 'orange'
    case 'formatting': return 'yellow'
    default: return 'cyan'
  }
}

export function getIconForItem(type: string, id: string): string {
  switch (type) {
    case 'profile': return PROFILE_ICONS[id] || '🤖'
    case 'skill': return SKILL_ICONS[id] || '⚡'
    case 'layer': return LAYER_ICONS[id] || '🧩'
    case 'provider': return PROVIDER_ICONS[id] || '☁️'
    default: return '❓'
  }
}
