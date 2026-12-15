import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [phase, setPhase] = useState<'reveal' | 'zoom' | 'done'>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'reveal'
  );

  useEffect(() => {
    if (phase === 'done') return;

    const timer = window.setTimeout(
      () => setPhase(phase === 'reveal' ? 'zoom' : 'done'),
      phase === 'reveal' ? 850 : 600
    );

    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'zoom' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ clipPath: 'inset(68% 0% 0% 0%)', scale: 0.92 }}
            animate={
              phase === 'zoom'
                ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 18, opacity: 0 }
                : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }
            }
            transition={{
              duration: phase === 'zoom' ? 0.6 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center"
          >
            <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
              <path
                d="M52 10H68L102 110H82L74 84H46L38 110H18L52 10ZM60 36L51 67H69L60 36Z"
                fill="#0A0A0A"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
