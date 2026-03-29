/**
 * Tests for shared types and the AI_PROVIDERS constant —
 * verifying data shape, completeness, and uniqueness.
 */

import { describe, it, expect } from 'vitest'
import { AI_PROVIDERS } from '../types'
import type { AgentProfile, Skill, Layer, SavedAgent, Toast } from '../types'

describe('AI_PROVIDERS constant', () => {
  it('has exactly 5 providers', () => {
    expect(AI_PROVIDERS).toHaveLength(5)
  })

  it('every provider has id, name, and color', () => {
    for (const p of AI_PROVIDERS) {
      expect(p).toHaveProperty('id')
      expect(p).toHaveProperty('name')
      expect(p).toHaveProperty('color')
      expect(typeof p.id).toBe('string')
      expect(typeof p.name).toBe('string')
      expect(p.color).toMatch(/^#[0-9a-fA-F]{6}$/)
    }
  })

  it('all provider IDs are unique', () => {
    const ids = AI_PROVIDERS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('includes Claude as a provider', () => {
    const names = AI_PROVIDERS.map((p) => p.name)
    expect(names).toContain('Claude')
  })

  it('includes Gemini as a provider', () => {
    const names = AI_PROVIDERS.map((p) => p.name)
    expect(names).toContain('Gemini')
  })
})

describe('Type shape validation (compile-time contracts)', () => {
  it('AgentProfile has required fields', () => {
    const profile: AgentProfile = { id: 'p1', name: 'Support', description: 'A helper' }
    expect(profile.id).toBe('p1')
    expect(profile.name).toBe('Support')
    expect(profile.description).toBeTruthy()
  })

  it('Skill has id, name, category, description', () => {
    const skill: Skill = { id: 'sk1', name: 'Web Search', category: 'information', description: 'Search' }
    expect(skill.category).toBe('information')
  })

  it('Layer has id, name, type, description', () => {
    const layer: Layer = { id: 'ly1', name: 'CoT', type: 'reasoning', description: 'Thinks step by step' }
    expect(layer.type).toBe('reasoning')
  })

  it('SavedAgent has all required fields', () => {
    const agent: SavedAgent = {
      name: 'My Agent',
      profileId: 'p1',
      skillIds: ['sk1', 'sk2'],
      layerIds: ['ly1'],
      provider: 'claude',
    }
    expect(agent.skillIds).toHaveLength(2)
    expect(agent.layerIds).toHaveLength(1)
  })

  it('Toast type field is constrained to success | error | info', () => {
    const t1: Toast = { id: '1', message: 'ok', type: 'success' }
    const t2: Toast = { id: '2', message: 'fail', type: 'error' }
    const t3: Toast = { id: '3', message: 'info', type: 'info' }
    expect([t1.type, t2.type, t3.type]).toEqual(['success', 'error', 'info'])
  })
})
