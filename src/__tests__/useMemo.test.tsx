/**
 * Tests for useMemo memoization contracts — verifying that expensive
 * derived values are only recomputed when their dependencies change.
 */

import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { useRef } from 'react'
import React from 'react'

// ── Helpers ───────────────────────────────────────────────────────────────────

interface Skill { id: string; name: string; category: string; description: string }

function filterSkills(skills: Skill[], query: string): Skill[] {
  const q = query.toLowerCase().trim()
  if (!q) return skills
  return skills.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q),
  )
}

// A component that uses useMemo to filter skills and tracks recomputations
function SkillFilterer({
  skills,
  query,
  onCompute,
}: {
  skills: Skill[]
  query: string
  onCompute: (results: Skill[]) => void
}) {
  const filtered = React.useMemo(() => {
    const result = filterSkills(skills, query)
    onCompute(result)
    return result
  }, [skills, query])

  return <div data-testid="count">{filtered.length}</div>
}

const SKILLS: Skill[] = [
  { id: 'sk1', name: 'Web Search', category: 'information', description: 'Search live internet' },
  { id: 'sk2', name: 'Code Execution', category: 'action', description: 'Run Python or JS' },
  { id: 'sk3', name: 'Database Query', category: 'information', description: 'Execute SQL queries' },
]

describe('useMemo — filterSkills memoization', () => {
  it('initial render computes the memoized value', () => {
    const onCompute = vi.fn((r: Skill[]) => r)
    render(<SkillFilterer skills={SKILLS} query="" onCompute={onCompute} />)
    expect(onCompute).toHaveBeenCalledTimes(1)
    expect(onCompute.mock.calls[0][0]).toHaveLength(3)
  })

  it('does NOT recompute when an unrelated prop changes (stable deps)', () => {
    const onCompute = vi.fn((r: Skill[]) => r)
    const { rerender } = render(
      <SkillFilterer skills={SKILLS} query="" onCompute={onCompute} />
    )
    // Re-render with the same skills reference and same query — no recompute
    rerender(<SkillFilterer skills={SKILLS} query="" onCompute={onCompute} />)
    expect(onCompute).toHaveBeenCalledTimes(1)
  })

  it('recomputes when the query dependency changes', () => {
    const onCompute = vi.fn((r: Skill[]) => r)
    const { rerender } = render(
      <SkillFilterer skills={SKILLS} query="" onCompute={onCompute} />
    )
    rerender(<SkillFilterer skills={SKILLS} query="search" onCompute={onCompute} />)
    expect(onCompute).toHaveBeenCalledTimes(2)
  })

  it('recomputes when the skills array reference changes', () => {
    const onCompute = vi.fn((r: Skill[]) => r)
    const { rerender } = render(
      <SkillFilterer skills={SKILLS} query="code" onCompute={onCompute} />
    )
    // New array reference with same content triggers recompute
    rerender(<SkillFilterer skills={[...SKILLS]} query="code" onCompute={onCompute} />)
    expect(onCompute).toHaveBeenCalledTimes(2)
  })

  it('returns correct filtered results for a query', () => {
    const results: Skill[][] = []
    const onCompute = vi.fn((r: Skill[]) => results.push(r))
    render(<SkillFilterer skills={SKILLS} query="sql" onCompute={onCompute} />)
    expect(results[0]).toHaveLength(1)
    expect(results[0][0].id).toBe('sk3')
  })

  it('returns all items for an empty query', () => {
    const results: Skill[][] = []
    render(<SkillFilterer skills={SKILLS} query="" onCompute={(r) => results.push(r)} />)
    expect(results[0]).toHaveLength(3)
  })

  it('returns empty array for a query with no matches', () => {
    const results: Skill[][] = []
    render(<SkillFilterer skills={SKILLS} query="zzzznotfound" onCompute={(r) => results.push(r)} />)
    expect(results[0]).toHaveLength(0)
  })
})

// ── useCallback memoization via ref tracking ──────────────────────────────────

describe('useCallback — handler identity', () => {
  function Counter({
    value,
    onIncrement,
    trackRef,
  }: {
    value: number
    onIncrement: () => void
    trackRef: React.MutableRefObject<(() => void) | null>
  }) {
    const handler = React.useCallback(() => onIncrement(), [onIncrement])
    trackRef.current = handler
    return <button onClick={handler}>{value}</button>
  }

  it('handler reference is stable across re-renders with same dependency', () => {
    const onIncrement = vi.fn()
    const ref = { current: null } as React.MutableRefObject<(() => void) | null>

    const { rerender } = render(<Counter value={1} onIncrement={onIncrement} trackRef={ref} />)
    const first = ref.current

    rerender(<Counter value={2} onIncrement={onIncrement} trackRef={ref} />)
    expect(ref.current).toBe(first)
  })

  it('handler reference changes when dependency changes', () => {
    const onIncrement1 = vi.fn()
    const onIncrement2 = vi.fn()
    const ref = { current: null } as React.MutableRefObject<(() => void) | null>

    const { rerender } = render(<Counter value={1} onIncrement={onIncrement1} trackRef={ref} />)
    const first = ref.current

    rerender(<Counter value={1} onIncrement={onIncrement2} trackRef={ref} />)
    expect(ref.current).not.toBe(first)
  })
})
