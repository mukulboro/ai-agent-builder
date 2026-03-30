import React from 'react';
import { Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FADE_IN_SCALE, STAGGER_CONTAINER } from '../../../constants/animations';
import { DraggableItem } from '../DraggableItem';
import type { Skill, Layer } from '../../../types';
import type { TabType } from './TabBar';

interface SidebarListProps {
  activeTab: TabType;
  items: (Skill | Layer)[];
}

export const SidebarList: React.FC<SidebarListProps> = ({ activeTab, items }) => {
  return (
    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            {...STAGGER_CONTAINER}
            className="space-y-4"
          >
            {items.map(item => (
              <motion.div
                layout
                key={item.id}
                {...FADE_IN_SCALE}
              >
                <DraggableItem item={item} type={activeTab === 'skills' ? 'skill' : 'layer'} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <Brain className="w-12 h-12 mb-4 opacity-20" />
          <p className="text-sm font-medium">No results found</p>
        </div>
      )}
    </div>
  );
};
