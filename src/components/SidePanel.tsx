import { useState } from 'react';
import {
  Brain,
  Zap,
  Layers,
  Bot,
  X,
} from 'lucide-react';
import DraggableItem  from './DraggableItem';
import type { AgentData } from '../types';

interface SidePanelProps {
  data: AgentData | null;
  loading: boolean;
  error: string | null;
  open: boolean;
  onClose: () => void;
  onAddItem?: (type: string, id: string) => void;
}

export default function SidePanel({
  data,
  loading,
  error,
  open,
  onClose,
  onAddItem,
}: SidePanelProps) {
  const providers = ['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'];

  const content = (
    <>
      {loading && (
        <div className="p-4">
          <div className="animate-pulse space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 rounded-lg bg-slate-800" />
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="p-4">
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-400">
            {error}
          </div>
        </div>
      )}

      {!data && !loading && !error && (
        <div className="p-4">
          <p className="text-sm text-slate-500">No data loaded.</p>
        </div>
      )}

      {data && !loading && (
        <>
          <Section title="Profiles" icon={Brain} count={data.agentProfiles.length}>
            {data.agentProfiles.map((p) => (
              <DraggableItem
                key={p.id}
                id={p.id}
                name={p.name}
                subtitle={p.description}
                type="profile"
                onSelect={() => onAddItem?.('profile', p.id)}
              />
            ))}
          </Section>

          <Section title="Skills" icon={Zap} count={data.skills.length}>
            {data.skills.map((s) => (
              <DraggableItem
                key={s.id}
                id={s.id}
                name={s.name}
                subtitle={s.category}
                type="skill"
                onSelect={() => onAddItem?.('skill', s.id)}
              />
            ))}
          </Section>

          <Section title="Layers" icon={Layers} count={data.layers.length}>
            {data.layers.map((l) => (
              <DraggableItem
                key={l.id}
                id={l.id}
                name={l.name}
                subtitle={l.type}
                type="layer"
                onSelect={() => onAddItem?.('layer', l.id)}
              />
            ))}
          </Section>

          <Section title="Providers" icon={Bot} count={providers.length}>
            {providers.map((p) => (
              <DraggableItem
                key={p}
                id={p}
                name={p}
                type="provider"
                onSelect={() => onAddItem?.('provider', p)}
              />
            ))}
          </Section>
        </>
      )}
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 overflow-y-auto border-r border-slate-800 md:block">
        {content}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={onClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-slate-950 shadow-2xl md:hidden">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3">
              <span className="text-sm font-semibold text-white">Components</span>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {content}
            </div>
          </aside>
        </>
      )}
    </>
  );
}

function Section({
  title,
  icon: Icon,
  count,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-slate-800/50">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-800/30"
      >
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Icon className="h-3.5 w-3.5" />
          {title}
        </span>
        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-500">
          {count}
        </span>
      </button>
      {open && <div className="flex flex-col gap-1.5 px-3 pb-3">{children}</div>}
    </div>
  );
}
