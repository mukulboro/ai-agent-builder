import { AnimatePresence, motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CREATIVE_CV_TEXT } from '../../constants';
import { TerminalBody } from './TerminalBody';
import { TerminalHeader } from './TerminalHeader';

export const CreativeCV = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const fullText = CREATIVE_CV_TEXT;

  useEffect(() => {
    if (isOpen) {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="w-full max-w-[95vw] sm:max-w-4xl bg-gray-900 rounded-container border border-gray-700 shadow-popover overflow-hidden flex flex-col max-h-[90vh]"
          >
            <TerminalHeader onClose={() => setIsOpen(false)} />
            <TerminalBody text={text} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="btn-secondary px-5 py-2.5 flex items-center gap-2"
      >
        <Code2 className="w-5 h-5" />
        <span>About Me</span>
      </button>

      {createPortal(modalContent, document.body)}
    </>
  );
};
