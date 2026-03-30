import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { POP_ITEM } from '../../../constants/animations';

interface ChipListProps {
  title: string;
  icon: React.ReactNode;
  items: { id: string; name: string }[];
  emptyLabel: string;
  colorClass: string;
  bgClass: string;
  shadowClass: string;
  onRemove: (id: string) => void;
}

export const ChipList = ({
  title,
  icon,
  items,
  emptyLabel,
  colorClass,
  bgClass,
  shadowClass,
  onRemove
}: ChipListProps) => {
  return (
    <div className="space-y-6">
      <label className="label-caps flex items-center gap-2">
        {icon}
        {title}
      </label>
      <div className="flex flex-wrap gap-4">
        <AnimatePresence mode="popLayout">
          {items.length > 0 ? (
            items.map(item => (
              <motion.div
                layout
                key={item.id}
                {...POP_ITEM}
                className="group card-pill"
              >
                <div className={`dot-indicator ${bgClass} ${shadowClass}`} />
                <span className={`text-sm font-bold ${colorClass}`}>
                  {item.name}
                </span>
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-1 hover:bg-danger-light text-text-muted/30 hover:text-danger rounded-lg transition-colors border border-transparent hover:border-danger-hover"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))
          ) : (
            <div className="w-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-border-main rounded-container bg-surface/30">
              <Plus className="w-8 h-8 text-text-muted/30 mb-2 font-bold" />
              <p className="text-sm text-text-muted font-bold uppercase tracking-widest">
                {emptyLabel}
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
