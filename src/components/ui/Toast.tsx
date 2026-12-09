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
            <motion.span initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 24 }} className="relative grid place-items-center">
              <motion.span initial={{ scale: 0.4, opacity: 0.7 }} animate={{ scale: 2.1, opacity: 0 }} transition={{ duration: 0.55 }} className="absolute w-5 h-5 rounded-full border border-[#10B981]" />
              <CheckCircle2 size={16} className="text-[#10B981] shrink-0" />
            </motion.span>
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
