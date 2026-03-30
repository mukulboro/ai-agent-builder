import { motion } from 'framer-motion';
import { Clock, Cpu } from 'lucide-react';
import { CreativeCV } from '../creative/CreativeCV';
import { formatTime } from '../../utils/format';

interface HeaderProps {
  sessionTime: number;
}

export const Header = ({ sessionTime }: HeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-glass flex flex-col md:flex-row justify-between items-center mb-8 gap-6 md:gap-4 bg-surface/30! backdrop-blur-md! p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
        <div className="p-2 sm:p-3 bg-linear-to-br from-primary to-violet-600 rounded-element shadow-card shadow-primary-border shrink-0">
          <Cpu className="text-white w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold bg-linear-to-br from-text-main to-text-muted bg-clip-text text-transparent leading-tight">
            AI Agent Builder
          </h1>
          <p className="text-text-muted font-medium text-xs sm:text-sm">
            Design your custom AI personality and capability set
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 w-full sm:w-auto justify-center sm:justify-end">
        <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-light border border-primary-border rounded-element shadow-sm">
          <Clock className="text-primary-muted w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-primary-hover font-semibold min-w-[60px] sm:min-w-[70px] text-center font-mono text-sm sm:text-base">
            {formatTime(sessionTime)}
          </span>
        </div>

        <CreativeCV />
      </div>
    </motion.header>
  );
};
