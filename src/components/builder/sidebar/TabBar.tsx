import React from 'react';
import { Layers, Zap } from 'lucide-react';

export type TabType = 'skills' | 'layers';

interface TabBarProps {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
}

export const TabBar: React.FC<TabBarProps> = ({ activeTab, onChange }) => {
  return (
    <div className="flex gap-2 p-1 bg-border-light/50 rounded-element mb-4 text-text-main">
      <button
        onClick={() => onChange('skills')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
          activeTab === 'skills' ? 'bg-surface text-primary shadow-sm' : 'text-text-muted hover:text-text-main'
        }`}
      >
        <Zap className="w-4 h-4" />
        Skills
      </button>
      <button
        onClick={() => onChange('layers')}
        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
          activeTab === 'layers' ? 'bg-surface text-primary shadow-sm' : 'text-text-muted hover:text-text-main'
        }`}
      >
        <Layers className="w-4 h-4" />
        Layers
      </button>
    </div>
  );
};
