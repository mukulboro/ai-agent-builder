import { Settings, Sparkles } from 'lucide-react';
import type { AgentProfile, AIProvider } from '../../../types';

interface ProfileSelectorProps {
  profiles: AgentProfile[];
  selectedProfile: string;
  selectedProvider: AIProvider;
  onProfileSelect: (id: string) => void;
  onProviderSelect: (provider: AIProvider) => void;
}

export const ProfileSelector = ({
  profiles,
  selectedProfile,
  selectedProvider,
  onProfileSelect,
  onProviderSelect
}: ProfileSelectorProps) => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1 sm:space-y-2 text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl font-bold text-text-main flex items-center justify-center sm:justify-start gap-2">
            <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-text-muted/40" />
            Build Your Agent
          </h2>
          <p className="text-text-muted font-medium text-xs sm:text-sm">
            Drag components here to configure your AI agent
          </p>
        </div>

        <div className="flex items-center justify-center sm:justify-end gap-4 w-full sm:w-auto">
          <div className="space-y-2 w-full sm:w-32 md:w-48">
            <label className="label-caps">AI Provider</label>
            <select
              value={selectedProvider}
              onChange={e => onProviderSelect(e.target.value as AIProvider)}
              className="w-full px-4 py-2.5 bg-surface border border-border-main rounded-element shadow-sm focus:ring-2 focus:ring-primary outline-none text-sm font-semibold transition-all"
            >
              <option value="">Select Provider</option>
              {['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'].map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="label-caps">Base Profile</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map(p => (
            <button
              key={p.id}
              onClick={() => onProfileSelect(p.id)}
              className={`
                p-5 rounded-card border-2 text-left transition-all duration-300 relative overflow-hidden group
                ${
                  selectedProfile === p.id
                    ? 'border-primary bg-surface shadow-popover shadow-primary-border ring-4 ring-primary/10'
                    : 'border-border-light bg-surface/70 hover:border-border-main hover:bg-surface'
                }
              `}
            >
              {selectedProfile === p.id && (
                <div className="absolute top-3 right-3">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center ring-4 ring-primary-light">
                    <Sparkles className="w-3 h-3 text-white fill-current" />
                  </div>
                </div>
              )}
              <h4
                className={`font-bold transition-colors ${selectedProfile === p.id ? 'text-primary' : 'text-text-main'}`}
              >
                {p.name}
              </h4>
              <p className="text-xs text-text-muted mt-2 font-medium leading-relaxed">
                {p.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
