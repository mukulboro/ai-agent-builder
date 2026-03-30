import { motion } from 'framer-motion';
import { Bot, Save } from 'lucide-react';
import { FOOTER_SLIDE } from '../../../constants/animations';

interface CanvasFooterProps {
  agentName: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
}

export const CanvasFooter = ({
  agentName,
  onNameChange,
  onSave
}: CanvasFooterProps) => {
  return (
    <motion.footer
      {...FOOTER_SLIDE}
      className="sticky bottom-0 mt-8 p-4 sm:p-6 bg-surface rounded-card border border-border-light shadow-popover flex flex-col md:flex-row gap-4 items-center z-20"
    >
      <div className="relative flex-1 w-full text-text-main">
        <Bot className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted/40" />
        <input
          type="text"
          placeholder="Give your agent a unique name..."
          value={agentName}
          onChange={e => onNameChange(e.target.value)}
          className="input-base pl-12 py-2 text-sm border-2 border-primary"
        />
      </div>
      <button
        onClick={onSave}
        className="btn-primary px-6 py-2.5 flex items-center gap-2 text-base border-2 border-primary shadow-lg shadow-primary-border transition-all active:scale-95 whitespace-nowrap"
      >
        <Save className="w-6 h-6" />
        Deploy Agent
      </button>
    </motion.footer>
  );
};
