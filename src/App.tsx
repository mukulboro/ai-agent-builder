import { useState, useEffect, useCallback, useRef } from 'react';
import { DndContext } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import type { AgentData } from './types';
import  Header  from './components/Header';
import  SidePanel  from './components/SidePanel';
import  {Canvas}  from './components/Canvas';
import type  {CanvasHandle}  from './components/Canvas';
import  SavedAgents  from './components/SavedAgents';

function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionTime, setSessionTime] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const fetchInProgress = useRef(false);
  const canvasRef = useRef<CanvasHandle>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchAPI = useCallback(async () => {
    if (fetchInProgress.current) return;

    fetchInProgress.current = true;
    setLoading(true);
    setError(null);
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      const response = await fetch('/data.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData: AgentData = await response.json();
      setData(jsonData);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch agent data';
      console.error('Error fetching data:', err);
      setError(message);
    } finally {
      setLoading(false);
      fetchInProgress.current = false;
    }
  }, []);

  useEffect(() => {
    fetchAPI();
  }, [fetchAPI]);

  const handleAddItem = useCallback((type: string, id: string) => {
    canvasRef.current?.addItem(type, id);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    canvasRef.current?.handleDragEnd(event);
  }, []);

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex h-screen flex-col bg-slate-950 text-slate-100">
        <Header
          onReload={fetchAPI}
          loading={loading}
          sessionTime={sessionTime}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <div className="flex flex-1 overflow-hidden">
          <SidePanel
            data={data}
            loading={loading}
            error={error}
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            onAddItem={handleAddItem}
          />

          <main className="flex flex-1 flex-col overflow-hidden p-3 lg:p-6">
            <Canvas ref={canvasRef} data={data} />
          </main>
        </div>

        <SavedAgents data={data} canvasRef={canvasRef} />
      </div>
    </DndContext>
  );
}

export default App;
