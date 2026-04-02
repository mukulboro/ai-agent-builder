import { useState, useEffect, useCallback } from 'react';
import { Trash2, Upload, FolderOpen, ChevronUp, X } from 'lucide-react';
import { Button } from './ui/button';
import { DrawerRoot, DrawerContent, DrawerTitle, DrawerClose } from './ui/drawer';
import Toast from './Toast';
import type { AgentData, SavedAgent, ToastMessage } from '../types';

interface SavedAgentsProps {
  data: AgentData | null;
  canvasRef: React.RefObject<{ loadAgent: (agent: SavedAgent) => void } | null>;
}

export default function SavedAgents({ data, canvasRef }: SavedAgentsProps) {
  const [agents, setAgents] = useState<SavedAgent[]>([]);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('savedAgents');
    if (saved) {
      try {
        setAgents(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved agents', e);
      }
    }
  }, []);

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('savedAgents');
      if (saved) {
        try {
          setAgents(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse saved agents', e);
        }
      }
    };
    window.addEventListener('savedAgentsUpdated', handleUpdate);
    return () => window.removeEventListener('savedAgentsUpdated', handleUpdate);
  }, []);

  const handleLoad = useCallback(
    (agent: SavedAgent) => {
      canvasRef.current?.loadAgent(agent);
      setDrawerOpen(false);
    },
    [canvasRef],
  );

  const handleDelete = useCallback((idToRemove: string) => {
    setAgents((prev) => {
      const updated = prev.filter((agent) => agent.id !== idToRemove);
      localStorage.setItem('savedAgents', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setAgents([]);
    localStorage.removeItem('savedAgents');
    setDrawerOpen(false);
    showToast('All saved agents cleared.', 'info');
  }, [showToast]);

  if (agents.length === 0) return null;

  const cardGrid = (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          data={data}
          onLoad={() => handleLoad(agent)}
          onDelete={() => handleDelete(agent.id)}
        />
      ))}
    </div>
  );

  return (
    <>
      <Toast toast={toast} />

      <section className="border-t border-slate-800 bg-slate-900/50 px-3 py-4 lg:max-h-[40vh] lg:overflow-hidden lg:px-6 lg:py-5 lg:flex lg:flex-col">
        <div className="mb-3 flex shrink-0 items-center justify-between lg:mb-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-300">
            <FolderOpen className="h-4 w-4 text-violet-400" />
            Saved Agents
            <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-500">
              {agents.length}
            </span>
          </h2>

          <div className="flex items-center gap-2">
            <DrawerRoot open={drawerOpen} onOpenChange={setDrawerOpen}>
              <button
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-8 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-transparent px-3 text-xs font-medium text-slate-300 transition-all duration-200 hover:bg-slate-800 hover:text-white lg:hidden"
              >
                <ChevronUp className="h-3.5 w-3.5" />
                View All
              </button>

              <DrawerContent>
                <div className="flex items-center justify-between px-4 pt-2 pb-3">
                  <DrawerTitle>Saved Agents ({agents.length})</DrawerTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="destructive" size="sm" onClick={handleClearAll}>
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear All
                    </Button>
                    <DrawerClose asChild>
                      <button className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white">
                        <X size={18} />
                      </button>
                    </DrawerClose>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto px-4 pb-8">
                  {cardGrid}
                </div>
              </DrawerContent>
            </DrawerRoot>

            <Button variant="destructive" size="sm" onClick={handleClearAll}>
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear All</span>
            </Button>
          </div>
        </div>

        {/* Desktop only: inline cards */}
        <div className="hidden min-h-0 flex-1 overflow-y-auto lg:block">
          {cardGrid}
        </div>
      </section>
    </>
  );
}

function AgentCard({
  agent,
  data,
  onLoad,
  onDelete,
}: {
  agent: SavedAgent;
  data: AgentData | null;
  onLoad: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="group rounded-xl border border-slate-800 bg-slate-900 p-3 transition-all duration-200 hover:border-slate-700 hover:shadow-lg hover:shadow-violet-500/5 sm:p-4">
      <h3 className="text-sm font-semibold text-white">{agent.name}</h3>

      <div className="mt-2 space-y-0.5 sm:mt-2.5 sm:space-y-1">
        <Detail label="Profile" value={data?.agentProfiles.find((p) => p.id === agent.profileId)?.name} />
        <Detail label="Skills" value={`${agent.skillIds?.length || 0} added`} />
        <Detail label="Layers" value={`${agent.layerIds?.length || 0} added`} />
        <Detail label="Provider" value={agent.provider} />
      </div>

      <div className="mt-2.5 flex gap-2 sm:mt-3">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={onLoad}
        >
          <Upload className="h-3 w-3" />
          Load
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="text-slate-500 hover:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <p className="flex items-center gap-1.5 text-xs">
      <span className="text-slate-600">{label}:</span>
      <span className="text-slate-400">{value || 'None'}</span>
    </p>
  );
}
