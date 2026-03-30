import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { FADE_IN_UP } from '../../constants/animations';

interface ErrorStateProps {
  message: string;
}

export const ErrorState = ({ message }: ErrorStateProps) => {
  return (
    <div className="min-h-screen bg-bg-subtle flex items-center justify-center p-8">
      <motion.div
        {...FADE_IN_UP}
        className="max-w-md w-full bg-surface rounded-container p-10 shadow-popover border border-danger-light text-center space-y-8"
      >
        <div className="relative mx-auto w-24 h-24 bg-danger-light rounded-full flex items-center justify-center">
          <AlertCircle className="w-12 h-12 text-danger" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-danger-hover rounded-full -z-10 opacity-30"
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-black text-text-main leading-tight">
            Configuration Failed
          </h2>
          <p className="text-text-muted font-medium leading-relaxed italic px-4 truncate">
            {message}
          </p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="btn-secondary w-full py-4 flex items-center justify-center gap-3 text-base"
        >
          <RefreshCw className="w-5 h-5" />
          Retry Initialization
        </button>

        <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">
          Ref: 500_SYSTEM_INITIALIZATION_ERROR
        </p>
      </motion.div>
    </div>
  );
};
