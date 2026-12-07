import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/theme';
import SplitFlapText from './reactbits/SplitFlapText';

interface PreloaderProps {
  onReady?: () => void;
  onComplete?: () => void;
}

const BOARD_WORDS = ['RAWAT', 'PRIYANSHU'];
const LOCKED_AT_MS = 1700;
const EXIT_AT_MS = 2150;
const REDUCED_EXIT_AT_MS = 950;

export default function Preloader({ onReady, onComplete }: PreloaderProps) {
  const { theme } = useTheme();
  const [locked, setLocked] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const lockDelay = reducedMotion ? 450 : LOCKED_AT_MS;
    const exitDelay = reducedMotion ? REDUCED_EXIT_AT_MS : EXIT_AT_MS;

    const lockTimer = window.setTimeout(() => {
      setLocked(true);
    }, lockDelay);

    const exitTimer = window.setTimeout(() => {
      setComplete(true);
      onReady?.();
    }, exitDelay);

    return () => {
      window.clearTimeout(lockTimer);
      window.clearTimeout(exitTimer);
    };
  }, [onReady]);


  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!complete && (
        <motion.div
          key="split-flap-preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--sc-canvas)] px-4 sm:px-8 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-fit max-w-full"
          >


            {/* Mechanical split-flap housing */}
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)]/80 px-3 py-3 sm:px-5 sm:py-4 shadow-[0_20px_50px_rgba(var(--sc-ink-rgb),0.06)]">
              <SplitFlapText
                words={BOARD_WORDS}
                flipDuration={0.065}
                stagger={0.035}
                cycleDelay={420}
                charset="alphanumeric"
                flipsPerChar={4}
                order="left"
                align="center"
                tileStyle="board"
                tileColor={theme === 'dark' ? '#17171d' : '#141414'}
                textColor="#f8f7f4"
                glare={0.16}
                depth={0.65}
                tileRadius={8}
                gap="clamp(4px, 0.8vw, 8px)"
                fontSize="clamp(26px, 6.2vw, 56px)"
                loop={false}
                padTo={10}
                intro
              />
            </div>


          </motion.div>
        </motion.div >
      )
      }
    </AnimatePresence >
  );
}
