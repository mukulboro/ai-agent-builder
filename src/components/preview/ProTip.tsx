import React from 'react';
import { Zap } from 'lucide-react';

export const ProTip: React.FC = () => {
  return (
    <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-16 h-16 bg-amber-200/20 rounded-bl-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-500" />
      <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider mb-1 flex items-center gap-1">
        <Zap className="w-3 h-3 fill-current" />
        Pro Tip
      </p>
      <p className="text-[11px] text-amber-800 leading-relaxed opacity-80 z-10 relative">
        Adding "Chain of Thought" and "Fact Checker" layers significantly improves accuracy in complex tasks.
      </p>
    </div>
  );
};
