import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FADE_IN_SCALE } from '../../../constants/animations';

interface DropOverlayProps {
  isOver: boolean;
}

export const DropOverlay = ({ isOver }: DropOverlayProps) => {
  return (
    <AnimatePresence>
      {isOver && (
        <motion.div
          {...FADE_IN_SCALE}
          className="absolute inset-0 bg-indigo-500/10 backdrop-blur-sm z-10 flex items-center justify-center border-4 border-indigo-500 rounded-3xl pointer-events-none"
        >
          <div className="bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-bounce">
            <Plus className="w-12 h-12 text-indigo-500" />
            <span className="text-xl font-bold text-indigo-700">
              Drop to Add
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
