import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import type { AgentData, Layer, SavedAgent, SaveFieldKey, Skill } from "../../helper/common.type"
import { agentNameKey, getCatalogForProfile, loadAgentConfiguration, parseSavedAgents } from "../../helper/commonFunction.presenter"

const useHome = () => {
    const [data, setData] = useState<AgentData | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
  
    const [selectedProfile, setSelectedProfile] = useState<string>('')
    const [selectedSkills, setSelectedSkills] = useState<string[]>([])
    const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  
    const [agentName, setAgentName] = useState('')
    const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
    const [selectedProvider, setSelectedProvider] = useState<string>('')
    /** When set, Save updates this library entry by id (set via Load). */
    const [editingAgentId, setEditingAgentId] = useState<string | null>(null)
  
    const [fieldErrors, setFieldErrors] = useState<
      Partial<Record<SaveFieldKey, string>>
    >({})
  
    const [skillSelectKey, setSkillSelectKey] = useState(0)
    const [layerSelectKey, setLayerSelectKey] = useState(0)
  
  
    const selectedProfileRef = useRef(selectedProfile)
    useEffect(() => {
      selectedProfileRef.current = selectedProfile
    }, [selectedProfile])
  
    const [toast, setToast] = useState<{
      message: string
      variant: 'success' | 'error'
    } | null>(null)
  
    const [confirmDialog, setConfirmDialog] = useState<
      | { kind: 'clear' }
      | { kind: 'delete'; agent: SavedAgent }
      | null
    >(null)
  
    const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  
    const showToast = useCallback(
      (message: string, variant: 'success' | 'error') => {
        if (toastTimer.current) clearTimeout(toastTimer.current)
        setToast({ message, variant })
        toastTimer.current = setTimeout(() => setToast(null), 3800)
      },
      [],
    )
  
    useEffect(() => {
      return () => {
        if (toastTimer.current) clearTimeout(toastTimer.current)
      }
    }, [])
  
    
  
    useEffect(() => {
      const saved = localStorage.getItem('savedAgents')
      if (!saved) return
      const agents = parseSavedAgents(saved)
      setSavedAgents(agents)
      localStorage.setItem('savedAgents', JSON.stringify(agents))
    }, [])
  
    useEffect(() => {
      const analyticsInterval = setInterval(() => {
        if (agentName !== '') {
          console.log(
            `[Analytics Heartbeat] User is working on agent named: "${agentName}"`,
          )
        } else {
          console.log(
            '[Analytics Heartbeat] User is working on an unnamed agent draft...',
          )
        }
      }, 8000)
      return () => clearInterval(analyticsInterval)
    }, [agentName])
  
    const persistSaved = useCallback((agents: SavedAgent[]) => {
      setSavedAgents(agents)
      localStorage.setItem('savedAgents', JSON.stringify(agents))
    }, [])
  
    const pruneSelectionsForCatalog = useCallback(
      (agentData: AgentData, profileId: string) => {
        const cat = getCatalogForProfile(agentData, profileId)
        setSelectedSkills((prev) => prev.filter((id) => cat.skillIds.includes(id)))
        setSelectedLayers((prev) => prev.filter((id) => cat.layerIds.includes(id)))
        setSkillSelectKey((k) => k + 1)
        setLayerSelectKey((k) => k + 1)
      },
      [],
    )
  
    const fetchAPI = useCallback(async () => {
      setLoading(true)
      setError(null)
      try {
        const jsonData = await loadAgentConfiguration()
        setData(jsonData)
        const pid = selectedProfileRef.current
        if (pid) {
          pruneSelectionsForCatalog(jsonData, pid)
        }
      } catch (err: unknown) {
        console.error('Error fetching data:', err)
        setError(
          err instanceof Error ? err.message : 'Failed to fetch agent data',
        )
      } finally {
        setLoading(false)
      }
    }, [pruneSelectionsForCatalog])
  
    const handleBaseProfileChange = (profileId: string) => {
      setSelectedProfile(profileId)
      setFieldErrors((prev) => ({ ...prev, profile: undefined }))
      if (data) {
        pruneSelectionsForCatalog(data, profileId)
      }
    }
  
    useEffect(() => {
      fetchAPI()
    }, [fetchAPI])
  
    const handleDeleteAgent = (id: string) => {
      persistSaved(
        savedAgents.filter((savedAgent) => savedAgent.id !== id),
      )
      setEditingAgentId((current) => (current === id ? null : current))
      showToast('Agent removed from library.', 'success')
    }
  
    const resetBuilderForm = useCallback(() => {
      setEditingAgentId(null)
      setSelectedProfile('')
      setSelectedSkills([])
      setSelectedLayers([])
      setAgentName('')
      setSelectedProvider('')
      setFieldErrors({})
      setSkillSelectKey((k) => k + 1)
      setLayerSelectKey((k) => k + 1)
    }, [])
  
    const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
      if (!data || !selectedProfile) return
      const layerId = e.target.value
      const { layerIds } = getCatalogForProfile(data, selectedProfile)
      if (
        layerId &&
        layerIds.includes(layerId) &&
        !selectedLayers.includes(layerId)
      ) {
        setSelectedLayers([...selectedLayers, layerId])
        setLayerSelectKey((k) => k + 1)
        setFieldErrors((prev) => ({ ...prev, layers: undefined }))
      }
    }
  
    const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
      if (!data || !selectedProfile) return
      const skillId = e.target.value
      const { skillIds } = getCatalogForProfile(data, selectedProfile)
      if (
        skillId &&
        skillIds.includes(skillId) &&
        !selectedSkills.includes(skillId)
      ) {
        setSelectedSkills([...selectedSkills, skillId])
        setSkillSelectKey((k) => k + 1)
        setFieldErrors((prev) => ({ ...prev, skills: undefined }))
      }
    }
  
    const handleSaveAgent = () => {
      const trimmed = agentName.trim()
      const nextErrors: Partial<Record<SaveFieldKey, string>> = {}
  
      if (!trimmed) {
        nextErrors.name = 'Agent name is required.'
      } else if (
        savedAgents.some(
          (savedAgent) =>
            agentNameKey(savedAgent.name) === agentNameKey(trimmed) &&
            (!editingAgentId || savedAgent.id !== editingAgentId),
        )
      ) {
        nextErrors.name = 'This name is already in use.'
      }
  
      if (!selectedProfile) {
        nextErrors.profile = 'Select a base profile.'
      }
  
      if (selectedSkills.length === 0) {
        nextErrors.skills = 'Add at least one skill for this profile.'
      }
  
      if (selectedLayers.length === 0) {
        nextErrors.layers = 'Add at least one personality layer.'
      }
  
      if (!selectedProvider) {
        nextErrors.provider = 'Select an AI provider.'
      }
  
      if (Object.keys(nextErrors).length > 0) {
        setFieldErrors(nextErrors)
        const parts: string[] = []
        if (nextErrors.name) parts.push(nextErrors.name)
        if (nextErrors.profile) parts.push(nextErrors.profile)
        if (nextErrors.skills) parts.push(nextErrors.skills)
        if (nextErrors.layers) parts.push(nextErrors.layers)
        if (nextErrors.provider) parts.push(nextErrors.provider)
        const summary = parts.join(' ')
        const dupOnly =
          Object.keys(nextErrors).length === 1 &&
          nextErrors.name === 'This name is already in use.'
        showToast(
          dupOnly ? 'This name is already in use.' : `Cannot save: ${summary}`,
          'error',
        )
        return
      }
  
      setFieldErrors({})
  
      const buildAgent = (id: string): SavedAgent => {
        const agent: SavedAgent = {
          id,
          name: trimmed,
          profileId: selectedProfile,
          skillIds: [...selectedSkills],
          layerIds: [...selectedLayers],
        }
        agent.provider = selectedProvider
        return agent
      }
  
      if (editingAgentId !== null) {
        const editing = savedAgents.find(
          (savedAgent) => savedAgent.id === editingAgentId,
        )
        if (editing) {
          persistSaved(
            savedAgents.map((savedAgent) =>
              savedAgent.id === editingAgentId
                ? buildAgent(savedAgent.id)
                : savedAgent,
            ),
          )
          showToast(`Updated “${trimmed}”.`, 'success')
          resetBuilderForm()
          return
        }
        setEditingAgentId(null)
      }
  
      const newAgent = buildAgent(crypto.randomUUID())
      persistSaved([...savedAgents, newAgent])
      showToast(`“${trimmed}” saved to your library.`, 'success')
      resetBuilderForm()
    }
  
    const handleLoadAgent = async (agent: SavedAgent) => {
      const pid = agent.profileId || ''
      setFieldErrors({})
      setEditingAgentId(agent.id)
      setAgentName(agent.name)
      setSelectedProvider(agent.provider || '')
      setSelectedProfile(pid)
      if (pid) {
        setLoading(true)
        setError(null)
        try {
          const jsonData = await loadAgentConfiguration()
          setData(jsonData)
          const cat = getCatalogForProfile(jsonData, pid)
          setSelectedSkills(
            (agent.skillIds || []).filter((savedSkillId) =>
              cat.skillIds.includes(savedSkillId),
            ),
          )
          setSelectedLayers(
            (agent.layerIds || []).filter((savedLayerId) =>
              cat.layerIds.includes(savedLayerId),
            ),
          )
          setSkillSelectKey((k) => k + 1)
          setLayerSelectKey((k) => k + 1)
        } catch (err: unknown) {
          console.error('Error fetching data:', err)
          setError(
            err instanceof Error ? err.message : 'Failed to fetch agent data',
          )
        } finally {
          setLoading(false)
        }
      } else {
        setSelectedSkills([])
        setSelectedLayers([])
        setSkillSelectKey((k) => k + 1)
        setLayerSelectKey((k) => k + 1)
      }
      showToast(`Loaded “${agent.name}” into the builder.`, 'success')
    }
  
    const selectedProfileObj = data?.agentProfiles.find(
      (agentProfile) => agentProfile.id === selectedProfile,
    )
  
    const skillsById = useMemo(() => {
      if (!data) return new Map<string, Skill>()
      return new Map(
        data.skills.map((skill) => [skill.id, skill] as const),
      )
    }, [data])
  
    const layersById = useMemo(() => {
      if (!data) return new Map<string, Layer>()
      return new Map(
        data.layers.map((layer) => [layer.id, layer] as const),
      )
    }, [data])
  
    const catalog = useMemo(() => {
      if (!data || !selectedProfile) return null
      return getCatalogForProfile(data, selectedProfile)
    }, [data, selectedProfile])
  
    const visibleSkills = useMemo(() => {
      if (!catalog) return []
      return catalog.skillIds
        .map((catalogSkillId) => skillsById.get(catalogSkillId))
        .filter(
          (resolvedSkill): resolvedSkill is Skill => resolvedSkill !== undefined,
        )
    }, [catalog, skillsById])
  
    const visibleLayers = useMemo(() => {
      if (!catalog) return []
      return catalog.layerIds
        .map((catalogLayerId) => layersById.get(catalogLayerId))
        .filter(
          (resolvedLayer): resolvedLayer is Layer =>
            resolvedLayer !== undefined,
        )
    }, [catalog, layersById])
  
    const editingAgent =
      editingAgentId === null
        ? null
        : savedAgents.find(
            (savedAgent) => savedAgent.id === editingAgentId,
          ) ?? null
  
  
    const handleClearAll = () => {
      if (confirmDialog?.kind === 'clear') {
        setEditingAgentId(null)
        persistSaved([])
        showToast('Library cleared.', 'success')
      } else {
        handleDeleteAgent(confirmDialog?.agent?.id ?? '')
      }
      setConfirmDialog(null)
    }

    return {
        data,
        loading,
        error,
        selectedProfile,
        selectedSkills,
        selectedLayers,
        agentName,
        savedAgents,
        selectedProvider,
        editingAgentId,
        fieldErrors,
        skillSelectKey,
        layerSelectKey,
        selectedProfileRef,
        toast,
        confirmDialog,
        handleClearAll,
        handleDeleteAgent,
        resetBuilderForm,
        handleLayerSelect,
        handleSkillSelect,
        handleSaveAgent,
        handleLoadAgent,
        selectedProfileObj,
        skillsById,
        layersById,
        catalog,
        visibleSkills,
        visibleLayers,
        editingAgent,
        fetchAPI,
        handleBaseProfileChange,
        persistSaved,
        pruneSelectionsForCatalog,
        setToast,
        setConfirmDialog,
        setAgentName,
        setSelectedProvider,
        setFieldErrors,
        setSelectedSkills,
        setSelectedLayers
    }
}

export default useHome