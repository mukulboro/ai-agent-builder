import { Terminal, X } from 'lucide-react';

interface TerminalHeaderProps {
  onClose: () => void;
}

export const TerminalHeader = ({ onClose }: TerminalHeaderProps) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-800/50 border-b border-gray-700">
      <div className="flex items-center gap-4">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-amber-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-xs font-mono font-bold tracking-widest uppercase">
          <Terminal className="w-3 h-3" />
          cv_v2.0.sh
        </div>
      </div>
      <button
        onClick={onClose}
        className="cursor-pointer p-1 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
