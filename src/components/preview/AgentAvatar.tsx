import { Bot, ShieldCheck } from 'lucide-react';

interface AgentAvatarProps {
  agentName?: string;
  profileName?: string;
}

export const AgentAvatar = ({ agentName, profileName }: AgentAvatarProps) => {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative">
        <div className="w-20 h-20 bg-linear-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 ring-4 ring-indigo-50 group-hover:rotate-3 transition-transform duration-500">
          <Bot className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center border-2 border-white shadow-lg">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-xl font-black text-gray-900 leading-tight">
          {agentName || 'Untethered AI'}
        </h3>
        <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest px-3 py-1 bg-indigo-50 rounded-full inline-block">
          {profileName || 'No Profile Selected'}
        </p>
      </div>
    </div>
  );
};
