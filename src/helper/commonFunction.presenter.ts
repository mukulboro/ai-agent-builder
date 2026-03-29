import type { AgentData, SavedAgent } from "./common.type"

export function agentNameKey(name: string) {
    return name.trim().toLowerCase()
  }
  
export async function loadAgentConfiguration(): Promise<AgentData> {
  // this should not good for performance, but for testing loading time it is okay
  const delay = Math.floor(Math.random() * 2000) + 1000
  await new Promise((resolve) => setTimeout(resolve, delay))
  const response = await fetch('/data.json')
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return response.json() as Promise<AgentData>
}
  
export function getCatalogForProfile(
  agentData: AgentData,
  profileId: string,
): { skillIds: string[]; layerIds: string[] } {
  const entry = agentData.profileCatalog?.[profileId]
  if (
    !entry ||
    !Array.isArray(entry.skillIds) ||
    !Array.isArray(entry.layerIds) ||
    entry.skillIds.length === 0 ||
    entry.layerIds.length === 0
  ) {
    return {
      skillIds: agentData.skills.map((skill) => skill.id),
      layerIds: agentData.layers.map((layer) => layer.id),
    }
  }
  return { skillIds: entry.skillIds, layerIds: entry.layerIds }
}
  
export function parseSavedAgents(raw: string): SavedAgent[] {
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const out: SavedAgent[] = []
    for (let index = 0; index < parsed.length; index++) {
      const item = parsed[index]
      if (!item || typeof item !== 'object') continue
      const o = item as Record<string, unknown>
      const name = typeof o.name === 'string' ? o.name : ''
      const profileId = typeof o.profileId === 'string' ? o.profileId : ''
      const skillIds = Array.isArray(o.skillIds)
        ? o.skillIds.filter(
            (rawSkillId): rawSkillId is string =>
              typeof rawSkillId === 'string',
          )
        : []
      const layerIds = Array.isArray(o.layerIds)
        ? o.layerIds.filter(
            (rawLayerId): rawLayerId is string =>
              typeof rawLayerId === 'string',
          )
        : []
      const id =
        typeof o.id === 'string' && o.id.length > 0
          ? o.id
          : `migrated-${index}-${crypto.randomUUID()}`
      const agent: SavedAgent = {
        id,
        name,
        profileId,
        skillIds,
        layerIds,
      }
      if (typeof o.provider === 'string' && o.provider.length > 0) {
        agent.provider = o.provider
      }
      out.push(agent)
    }
    return out
  } catch {
    return []
  }
}