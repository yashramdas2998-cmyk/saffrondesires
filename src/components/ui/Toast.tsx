import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[#121316] text-[#FAF8F5] border border-white/10 rounded shadow-canvas-lg font-mono text-xs"
        >
          {type === 'success' ? (
            <CheckCircle2 size={16} className="text-[#10B981] shrink-0" />
          ) : (
            <Info size={16} className="text-[#2547FA] shrink-0" />
          )}
          <span>{message}</span>
          <button
            onClick={onClose}
            className="p-1 text-white/50 hover:text-white transition-colors ml-2"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
