import { useState, useEffect, useCallback } from 'react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { SavedAgent } from './types';

import { Navbar } from './components/layout/Navbar';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { AgentCanvas } from './components/builder/AgentCanvas';
import { SavedAgentsGallery } from './components/SavedAgentsGallery';
import { GlassToast } from './components/toast/GlassToast';
import './index.css';

import { useAgentData } from './hooks/useAgentData';
import { useAgentBuilder } from './hooks/useAgentBuilder';
import { useFormState } from './hooks/useFormState';
import { useNavigation } from './hooks/useNavigation';
import { usePersistence } from './hooks/usePersistence';
import { useDndHandlers } from './hooks/useDndHandlers';
import { DeleteAgentModal } from './components/modals/DeleteAgentModal';
import { ClearLibraryModal } from './components/modals/ClearLibraryModal';
import { DragOverlayContent } from './components/builder/DragOverlayContent';
import { AppLayout, MainContent } from './components/layout/AppLayout';

function App() {
  const { data, loading, error } = useAgentData();
  const { 
    selectedSkills, setSelectedSkills, 
    selectedLayers, setSelectedLayers, 
    addSkill, addLayer, removeSkill, removeLayer, clearCanvas 
  } = useAgentBuilder();
  
  const { 
    selectedProfile, setSelectedProfile, 
    agentName, setAgentName, 
    description, setDescription, 
    tone, setTone, 
    isActive, setIsActive, 
    selectedProvider, setSelectedProvider, 
    editingConnectionId, setEditingConnectionId, 
    resetForm 
  } = useFormState();

  const { 
    activeFocusArea, 
    leftSelectedIndex, setLeftSelectedIndex, 
    rightSelectedIndex, setRightSelectedIndex, 
    zoomLevel, setZoomLevel, 
    isSidebarOpen, setIsSidebarOpen 
  } = useNavigation();

  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info' | 'error'} | null>(null);

  const handleLoadAgent = useCallback((agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '');
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || '');
    setDescription(agent.description || '');
    setTone(agent.tone || '');
    setIsActive(agent.isActive !== undefined ? agent.isActive : true);
  }, [setSelectedProfile, setSelectedSkills, setSelectedLayers, setAgentName, setSelectedProvider, setDescription, setTone, setIsActive]);

  const { 
    savedAgents, confirmDeleteId, setConfirmDeleteId, 
    showClearAllModal, setShowClearAllModal, 
    handleSaveAgent, confirmDelete, confirmClearAll 
  } = usePersistence({
    agentName, selectedProfile, selectedSkills, selectedLayers, 
    selectedProvider, description, tone, isActive,
    onSetNotification: setNotification,
    onResetForm: resetForm
  });

  const { sensors, activeDragItem, handleDragStart, handleDragEnd } = useDndHandlers({
    onAddSkill: addSkill,
    onAddLayer: addLayer
  });

  // V1 Parity: Background Analytics Heartbeat
  useEffect(() => {
    const heartbeat = setInterval(() => {
      if (agentName || selectedSkills.length > 0 || selectedLayers.length > 0) {
        console.log('[Analytics] System Heartbeat:', {
          agent: agentName || 'Unnamed Agent',
          skills: selectedSkills.length,
          layers: selectedLayers.length,
          timestamp: new Date().toISOString()
        });
      }
    }, 60000);
    return () => clearInterval(heartbeat);
  }, [agentName, selectedSkills.length, selectedLayers.length]);

  const handleClearCanvas = useCallback(() => {
    clearCanvas();
    resetForm();
    setNotification({ message: 'Canvas and configurations refreshed.', type: 'info' });
  }, [clearCanvas, resetForm]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      <Navbar 
        zoomLevel={zoomLevel} 
        setZoomLevel={setZoomLevel} 
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <AppLayout>
          
          <div className={`sidebar-left ${isSidebarOpen.left ? 'open' : ''}`} style={{ flex: '0 0 auto', display: 'flex', opacity: activeFocusArea === 'left' ? 1 : 0.8, transition: 'opacity 0.3s' }}>
             <LeftSidebar 
               data={data} 
               loading={loading} 
               isFocused={activeFocusArea === 'left'}
               selectedIndex={leftSelectedIndex}
               setSelectedIndex={setLeftSelectedIndex}
               onAddSkill={addSkill}
               onAddLayer={addLayer}
             />
          </div>
          
          <MainContent activeFocusArea={activeFocusArea}>
            {error && <div style={{ background: '#ff4444', color: '#fff', padding: '12px 24px', fontSize: '13px', textAlign: 'center' }}>{error}</div>}
            
            <main className="zoom-container" style={{ 
              padding: '64px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              minHeight: 'min-content',
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'top center'
            }}>
              <div style={{ width: '100%', maxWidth: '1000px' }}>
                
                <AgentCanvas 
                  data={data}
                  selectedSkills={selectedSkills}
                  selectedLayers={selectedLayers}
                  removeSkill={removeSkill}
                  removeLayer={removeLayer}
                  isActive={isActive}
                  editingConnectionId={editingConnectionId}
                  setEditingConnectionId={setEditingConnectionId}
                  onRefresh={handleClearCanvas}
                  isFocused={activeFocusArea === 'canvas'}
                />
                
                {savedAgents.length > 0 && (
                  <div style={{ marginTop: '80px', paddingBottom: '40px' }}>
                    <SavedAgentsGallery 
                      agents={savedAgents}
                      data={data}
                      onLoad={handleLoadAgent}
                      onDelete={(id) => setConfirmDeleteId(id)}
                      onClearAll={() => setShowClearAllModal(true)}
                    />
                  </div>
                )}

              </div>
            </main>
          </MainContent>

          <div className={`sidebar-right ${isSidebarOpen.right ? 'open' : ''}`} style={{ flex: '0 0 auto', display: 'flex', opacity: activeFocusArea === 'right' ? 1 : 0.8, transition: 'opacity 0.3s' }}>
            <RightSidebar 
              data={data} 
              selectedProfile={selectedProfile}
              setSelectedProfile={setSelectedProfile}
              selectedProvider={selectedProvider}
              setSelectedProvider={setSelectedProvider}
              agentName={agentName}
              setAgentName={setAgentName}
              description={description}
              setDescription={setDescription}
              tone={tone}
              setTone={setTone}
              isActive={isActive}
              setIsActive={setIsActive}
              editingConnectionId={editingConnectionId}
              onBackToGlobal={() => setEditingConnectionId(null)}
              onSave={handleSaveAgent}
              isFocused={activeFocusArea === 'right'}
              selectedIndex={rightSelectedIndex}
              setSelectedIndex={setRightSelectedIndex}
            />
          </div>

        </AppLayout>
        
        <DragOverlay dropAnimation={{ duration: 150, easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)' }}>
          <DragOverlayContent activeDragItem={activeDragItem} />
        </DragOverlay>

      </DndContext>

      {notification && (
        <GlassToast 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}

      <DeleteAgentModal 
        isOpen={confirmDeleteId !== null} 
        onClose={() => setConfirmDeleteId(null)} 
        onConfirm={confirmDelete} 
      />

      <ClearLibraryModal 
        isOpen={showClearAllModal} 
        onClose={() => setShowClearAllModal(false)} 
        onConfirm={confirmClearAll} 
      />
    </div>
  );
}

export default App;