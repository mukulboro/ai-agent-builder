---
name: bugs-analysis
description: Complete analysis of intentional bugs and issues in the original codebase
type: project
---

# Bugs Found in Original App.tsx

## Overview

The original codebase contains intentional React anti-patterns and performance issues. This document details each bug, its location, the problem, and the fix.

---

## Bug #1: Direct State Mutation

**Location**: `src/App.tsx:121-123`

**Code**:

```tsx
const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
  const layerId = e.target.value;
  if (layerId && !selectedLayers.includes(layerId)) {
    selectedLayers.push(layerId)        // ❌ MUTATION
    setSelectedLayers(selectedLayers)   // ❌ Same reference
  }
  ...
}
```

**Problem**: Directly mutating the state array with `.push()` violates React's immutability principle. The state reference is unchanged, so React may not detect the change and re-render.

**Fix**:

```tsx
setSelectedLayers([...selectedLayers, layerId])
// OR
setSelectedLayers((prev) => [...prev, layerId])
```

---

## Bug #2: Unnecessary API Refetch

**Location**: `src/App.tsx:126, 137, 209`

**Code**:

```tsx
onChange={handleLayerSelect}  // calls fetchAPI() at end
onChange={handleSkillSelect}  // calls fetchAPI() at end
onChange={(e) => { setSelectedProfile(e.target.value); fetchAPI() }}
```

**Problem**: `fetchAPI()` is called after every selection change. The data in `data.json` is static and never changes. This causes:

- Unnecessary network requests
- 1-3 second simulated delays on every interaction
- Poor user experience
- Wasted resources

**Fix**: Remove all `fetchAPI()` calls from selection handlers. Data should only be fetched once on mount.

---

## Bug #3: Stale Closure in Analytics Interval

**Location**: `src/App.tsx:80-90`

**Code**:

```tsx
useEffect(() => {
  const analyticsInterval = setInterval(() => {
    if (agentName !== '') {
      console.log(`[Analytics Heartbeat] User is working on agent named: "${agentName}"`)
    } else {
      console.log(`[Analytics Heartbeat] User is working on an unnamed agent draft...`)
    }
  }, 8000)

  return () => clearInterval(analyticsInterval)
}, []) // ❌ Empty dependency array
```

**Problem**: The effect captures `agentName` at mount time (empty string). Even if the user types a name, the interval logs the stale initial value forever. The heartbeat will always say "unnamed agent draft".

**Fix**: Use a ref to track current value, or restructure:

```tsx
const agentNameRef = useRef(agentName)
agentNameRef.current = agentName

useEffect(() => {
  const analyticsInterval = setInterval(() => {
    const currentName = agentNameRef.current
    if (currentName !== '') {
      console.log(`[Analytics Heartbeat] User is working on agent named: "${currentName}"`)
    }
  }, 8000)
  return () => clearInterval(analyticsInterval)
}, []) // Now correctly captures ref
```

---

## Bug #4: Missing useEffect Dependencies

**Location**: Multiple locations

**Problem**: ESLint react-hooks plugin would flag these as warnings. Effects that read state must include that state in dependencies, or use refs/workarounds.

**Affected Effects**:

- Analytics heartbeat (reads `agentName`, has `[]`)
- Session timer (correct - intentionally runs once)

**Fix**: See Bug #3 solution using refs, or properly structure dependencies.

---

## Bug #5: Inefficient Array Operations

**Location**: `src/App.tsx:274-277, 286-290, 306-310`

**Code**:

```tsx
{selectedProfile && data ? (
  <p>
    <strong>{data.agentProfiles.find(p => p.id === selectedProfile)?.name}</strong>:
    {' '}{data.agentProfiles.find(p => p.id === selectedProfile)?.description}
  </p>
)}
```

**Problem**: Same `.find()` called twice in same render. For selected skills/layers, find is called for each item in a loop. This is inefficient for larger lists.

**Fix**: Create lookup maps or memoize selections:

```tsx
const selectedProfileData = useMemo(
  () => data?.agentProfiles.find((p) => p.id === selectedProfile),
  [data, selectedProfile]
)
```

---

## Bug #6: Session Timer - Not Really a Bug

**Location**: `src/App.tsx:59-66`

**Analysis**: This is intentional behavior - tracks session time. Not a bug, but could be extracted to a custom hook for cleaner code.

---

## Summary of Fixes Required

| Priority     | Bug                     | Impact                    | Status                       |
| ------------ | ----------------------- | ------------------------- | ---------------------------- |
| **Critical** | #1 State Mutation       | Can cause renders to fail | ✅ Fixed                     |
| **Critical** | #2 Unnecessary Refetch  | Severely impacts UX       | ✅ Fixed                     |
| **High**     | #3 Stale Closure        | Incorrect analytics data  | ✅ Fixed                     |
| **Medium**   | #4 Missing Dependencies | ESLint warnings           | ✅ Fixed (via Bug #3 useRef) |
| **Medium**   | #5 Inefficient Finds    | Performance degradation   | ✅ Fixed                     |
| N/A          | #6 Session Timer        | Not a bug                 | —                            |

## How to Apply

When fixing bugs:

1. Fix in order of priority (Critical first)
2. Make minimal, targeted changes
3. Verify fix with testing
4. Update this document with fix verification
