import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-xl border border-indigo-950/15 bg-[#0B1026] px-4 py-3 text-xs font-semibold text-[#F8FAFF] shadow-xl shadow-indigo-950/25 dark:border-indigo-500/30 dark:bg-[#0B1128] dark:text-white dark:shadow-black/50"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-[#1D4ED8] to-[#7C3AED] text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
