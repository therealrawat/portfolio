import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { navigateTo } from '../utils/navigation';
import logoDark from '../assets/pr-dark.svg';
import logoLight from '../assets/pr-light.svg';
import { useTheme } from '../context/theme';

export interface StoryChapter {
  id: string;
  badge: string;
  title: string;
  content: string[];
}

interface StoryBookProps {
  chapters: StoryChapter[];
}

const LEAF_TRANSITION = {
  duration: 0.85,
  ease: [0.645, 0.045, 0.355, 1] as const,
};

/**
 * Renders the closing inline links and CTAs inside Chapter 05 ("...and that brings us to today!").
 * Clicks stop propagation so links/buttons do not trigger the surrounding page flip.
 */
function TodayActions({ compact = false }: { compact?: boolean }) {
  return (
    <div onClick={(e) => e.stopPropagation()} className="space-y-4">
      <p className={compact ? 'text-sm leading-relaxed' : 'text-[13px] sm:text-sm leading-relaxed'}>
        You can check out some of my{' '}
        <button
          type="button"
          onClick={() => navigateTo('projects')}
          className="text-[var(--sc-ink)] font-medium underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--sc-ink)] transition-all cursor-pointer"
        >
          past work here
        </button>
        , read my thoughts on building products, or connect with me on{' '}
        <a
          href="https://linkedin.com/in/rawat-priyanshu"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[var(--sc-ink)] font-medium underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--sc-ink)] transition-all"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        . Have an idea you want to bring to life?{' '}
        <a
          href="mailto:priyanshurawat.business@gmail.com"
          className="text-[var(--sc-ink)] font-semibold underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--sc-ink)] transition-all"
        >
          Let&apos;s talk and get it built
        </a>
        .
      </p>

      <div className="pt-1 flex flex-wrap items-center gap-2.5">
        <a
          href="mailto:priyanshurawat.business@gmail.com"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--sc-accent)] hover:opacity-90 text-[var(--sc-accent-ink)] text-xs font-semibold transition-all shadow-[0_4px_14px_rgba(var(--sc-ink-rgb),0.12)] cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Let&apos;s Talk &amp; Build</span>
        </a>

        <button
          type="button"
          onClick={() => navigateTo('projects')}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--line)] hover:border-[var(--sc-ink)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-semibold transition-all cursor-pointer"
        >
          <span>Explore Projects</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/**
 * Interactive 3D animated flip-book displaying the long-form story chapters.
 * Desktop renders a double-sided hinged 2-page spread; mobile renders a crisp 3D single-page flip reader.
 */
export default function StoryBook({ chapters }: StoryBookProps) {
  // Desktop leaf index: 0 = cover closed, 1 = spread 1 (Prologue | Ch1), 2 = spread 2 (Ch2 | Ch3),
  // 3 = spread 3 (Ch4 | Ch5), 4 = back cover closed.
  const totalLeaves = 4;
  const { theme } = useTheme();
  const coverLogo = theme === 'dark' ? logoDark : logoLight;
  const [flippedCount, setFlippedCount] = useState<number>(0);
  const [activeLeaf, setActiveLeaf] = useState<number | null>(null);
  const [mobilePageIdx, setMobilePageIdx] = useState<number>(0);
  const [mobileDir, setMobileDir] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const flipTimerRef = useRef<number | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  // Synthesize two clearly distinct acoustics:
  // 1) Cover (isCover=true): heavy damped hardcover board thud + subtle cloth spine friction
  // 2) Inner page (isCover=false): crisp, airy dual-stage paper flick & high-frequency swish
  const playPageSound = useCallback(
    (isCover: boolean, direction: 'next' | 'prev') => {
      if (!soundEnabled || typeof window === 'undefined') return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as Window & { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }

        const now = ctx.currentTime;

        if (isCover) {
          // ── Hardcover: deep weighted board thump + muffled cloth slide ──
          const thudOsc = ctx.createOscillator();
          const thudFilter = ctx.createBiquadFilter();
          const thudGain = ctx.createGain();
          thudOsc.type = 'triangle';
          const impactTime = now + (direction === 'next' ? 0.05 : 0.14);
          thudOsc.frequency.setValueAtTime(direction === 'next' ? 105 : 92, impactTime);
          thudOsc.frequency.exponentialRampToValueAtTime(34, impactTime + 0.13);

          thudFilter.type = 'lowpass';
          thudFilter.frequency.setValueAtTime(280, impactTime);

          thudGain.gain.setValueAtTime(0.001, impactTime);
          thudGain.gain.linearRampToValueAtTime(0.26, impactTime + 0.012);
          thudGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.16);

          thudOsc.connect(thudFilter);
          thudFilter.connect(thudGain);
          thudGain.connect(ctx.destination);
          thudOsc.start(impactTime);
          thudOsc.stop(impactTime + 0.18);

          // Secondary woody spine/hinge knock
          const knockOsc = ctx.createOscillator();
          const knockGain = ctx.createGain();
          knockOsc.type = 'sine';
          const knockTime = direction === 'next' ? now + 0.02 : impactTime + 0.015;
          knockOsc.frequency.setValueAtTime(175, knockTime);
          knockOsc.frequency.exponentialRampToValueAtTime(68, knockTime + 0.05);
          knockGain.gain.setValueAtTime(0.001, knockTime);
          knockGain.gain.linearRampToValueAtTime(0.11, knockTime + 0.006);
          knockGain.gain.exponentialRampToValueAtTime(0.001, knockTime + 0.06);

          knockOsc.connect(knockGain);
          knockGain.connect(ctx.destination);
          knockOsc.start(knockTime);
          knockOsc.stop(knockTime + 0.07);

          // Soft low-passed cloth spine friction (no bright paper hiss)
          const clothLen = Math.floor(ctx.sampleRate * 0.24);
          const clothBuf = ctx.createBuffer(1, clothLen, ctx.sampleRate);
          const clothData = clothBuf.getChannelData(0);
          for (let i = 0; i < clothLen; i++) {
            const w = Math.random() * 2 - 1;
            clothData[i] = i > 0 ? clothData[i - 1] * 0.78 + w * 0.22 : w;
          }
          const clothSrc = ctx.createBufferSource();
          clothSrc.buffer = clothBuf;
          const clothFilter = ctx.createBiquadFilter();
          clothFilter.type = 'lowpass';
          clothFilter.frequency.setValueAtTime(420, now);
          const clothGain = ctx.createGain();
          clothGain.gain.setValueAtTime(0.001, now);
          clothGain.gain.linearRampToValueAtTime(0.07, now + 0.06);
          clothGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

          clothSrc.connect(clothFilter);
          clothFilter.connect(clothGain);
          clothGain.connect(ctx.destination);
          clothSrc.start(now);
          clothSrc.stop(now + 0.24);
        } else {
          // ── Paper Page: crisp corner flick followed by airy high-frequency sweep ──
          const flickLen = Math.floor(ctx.sampleRate * 0.045);
          const flickBuf = ctx.createBuffer(1, flickLen, ctx.sampleRate);
          const flickData = flickBuf.getChannelData(0);
          for (let i = 0; i < flickLen; i++) {
            flickData[i] = Math.random() * 2 - 1;
          }
          const flickSrc = ctx.createBufferSource();
          flickSrc.buffer = flickBuf;
          const flickFilter = ctx.createBiquadFilter();
          flickFilter.type = 'highpass';
          flickFilter.frequency.setValueAtTime(2400, now);
          const flickGain = ctx.createGain();
          flickGain.gain.setValueAtTime(0.001, now);
          flickGain.gain.linearRampToValueAtTime(0.065, now + 0.006);
          flickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

          flickSrc.connect(flickFilter);
          flickFilter.connect(flickGain);
          flickGain.connect(ctx.destination);
          flickSrc.start(now);
          flickSrc.stop(now + 0.045);

          // Main airy paper swish
          const swipeStart = now + 0.032;
          const swipeDur = 0.17;
          const swipeLen = Math.floor(ctx.sampleRate * swipeDur);
          const swipeBuf = ctx.createBuffer(1, swipeLen, ctx.sampleRate);
          const swipeData = swipeBuf.getChannelData(0);
          for (let i = 0; i < swipeLen; i++) {
            swipeData[i] = Math.random() * 2 - 1;
          }
          const swipeSrc = ctx.createBufferSource();
          swipeSrc.buffer = swipeBuf;
          const swipeFilter = ctx.createBiquadFilter();
          swipeFilter.type = 'bandpass';
          swipeFilter.Q.setValueAtTime(2.1, swipeStart);
          swipeFilter.frequency.setValueAtTime(
            direction === 'next' ? 1700 : 4200,
            swipeStart
          );
          swipeFilter.frequency.exponentialRampToValueAtTime(
            direction === 'next' ? 4600 : 1500,
            swipeStart + swipeDur
          );

          const swipeGain = ctx.createGain();
          swipeGain.gain.setValueAtTime(0.001, swipeStart);
          swipeGain.gain.linearRampToValueAtTime(0.11, swipeStart + 0.035);
          swipeGain.gain.exponentialRampToValueAtTime(0.001, swipeStart + swipeDur);

          swipeSrc.connect(swipeFilter);
          swipeFilter.connect(swipeGain);
          swipeGain.connect(ctx.destination);
          swipeSrc.start(swipeStart);
          swipeSrc.stop(swipeStart + swipeDur);
        }
      } catch {
        // Ignore audio errors on restricted devices
      }
    },
    [soundEnabled]
  );

  const triggerLeafAnimation = (leafIdx: number, nextCount: number) => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }
    const direction = nextCount > flippedCount ? 'next' : 'prev';
    playPageSound(leafIdx === 0 || leafIdx === totalLeaves - 1, direction);
    setActiveLeaf(leafIdx);
    setFlippedCount(nextCount);
    flipTimerRef.current = window.setTimeout(() => {
      setActiveLeaf(null);
    }, 850);
  };

  const flipNext = () => {
    if (flippedCount >= totalLeaves) return;
    triggerLeafAnimation(flippedCount, flippedCount + 1);
  };

  const flipPrev = () => {
    if (flippedCount <= 0) return;
    triggerLeafAnimation(flippedCount - 1, flippedCount - 1);
  };

  const jumpToSpread = (targetCount: number) => {
    if (targetCount === flippedCount) return;
    const movingLeaf =
      targetCount > flippedCount ? flippedCount : Math.max(0, flippedCount - 1);
    triggerLeafAnimation(movingLeaf, targetCount);
  };

  // Chapter -> Spread mapping:
  // Ch1 (idx 0) -> Spread 1, Ch2/3 -> Spread 2, Ch4/5 -> Spread 3
  const chapterToSpread = (chapterIdx: number) => {
    if (chapterIdx === 0) return 1;
    if (chapterIdx <= 2) return 2;
    return 3;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handleDesktopSwipeEnd = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (dx < -55) flipNext();
    else if (dx > 55) flipPrev();
  };

  const goToMobilePage = (targetIdx: number) => {
    if (targetIdx === mobilePageIdx || targetIdx < 0 || targetIdx >= chapters.length) return;
    const dir: 'next' | 'prev' = targetIdx > mobilePageIdx ? 'next' : 'prev';
    setMobileDir(dir === 'next' ? 1 : -1);
    playPageSound(false, dir);
    setMobilePageIdx(targetIdx);
  };

  const handleMobileSwipeEnd = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (dx < -45 && mobilePageIdx < chapters.length - 1) {
      goToMobilePage(mobilePageIdx + 1);
    } else if (dx > 45 && mobilePageIdx > 0) {
      goToMobilePage(mobilePageIdx - 1);
    }
  };

  // Center the book cleanly whether showing front cover alone, open 2-page spread, or back cover
  const desktopShift =
    flippedCount === 0
      ? '-translate-x-1/4'
      : flippedCount === totalLeaves
        ? 'translate-x-1/4'
        : 'translate-x-0';

  const getLeafZIndex = (leafIdx: number) => {
    if (activeLeaf === leafIdx) return totalLeaves + 10;
    const isFlipped = leafIdx < flippedCount;
    return isFlipped ? leafIdx + 1 : totalLeaves - leafIdx;
  };

  const spreadLabels = [
    'Cover',
    'Prologue & Ch. 01',
    'Ch. 02 — Ch. 03',
    'Ch. 04 — Ch. 05',
    'End',
  ];

  const renderChapterBody = (chapter: StoryChapter, pageNumber: string) => (
    <div className="h-full flex flex-col select-none">
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase font-mono tracking-[0.25em] text-[var(--sc-ink-soft)] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink)]" />
          <span>{chapter.badge}</span>
        </div>
        <span className="text-[10px] font-mono text-[var(--sc-ink-soft)]/70">
          p. {pageNumber}
        </span>
      </div>

      <h3 className="text-xl lg:text-2xl font-black text-[var(--sc-ink)] tracking-tight leading-[1.15] mb-5">
        {chapter.title}
      </h3>

      <div className="space-y-3.5 text-[13px] lg:text-[14px] text-[var(--sc-ink-soft)] font-light leading-[1.7]">
        {chapter.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        {chapter.id === 'today' && <TodayActions />}
      </div>
    </div>
  );

  const activeMobileChapter = chapters[mobilePageIdx];

  return (
    <div className="w-full">
      {/* ─── Desktop / Tablet Interactive 2-Page 3D Flip Book (md+) ─────────── */}
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') flipNext();
          else if (e.key === 'ArrowLeft') flipPrev();
        }}
        aria-label="Interactive story book. Use left and right arrow keys or click pages to turn."
        className="hidden md:block focus:outline-none"
      >
        {/* Book Stage with Deep 3D Perspective */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handleDesktopSwipeEnd}
          className="relative w-full flex justify-center py-4 overflow-visible"
          style={{ perspective: '2400px' }}
        >
          {/* Ambient Book Desk Shadow */}
          <div
            className={`relative w-full max-w-[920px] h-[540px] lg:h-[560px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${desktopShift}`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Resting Book Backboard / Stacked Paper Edge Depth */}
            {flippedCount > 0 && flippedCount < totalLeaves && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 left-0 w-1/2 rounded-l-2xl bg-[var(--surface-strong)] border border-[var(--line)] -translate-x-1.5 shadow-[0_24px_50px_-16px_rgba(var(--sc-ink-rgb),0.18)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 right-0 w-1/2 rounded-r-2xl bg-[var(--surface-strong)] border border-[var(--line)] translate-x-1.5 shadow-[0_24px_50px_-16px_rgba(var(--sc-ink-rgb),0.18)]"
                />
              </>
            )}

            {/* Central Binding Spine Shadow when Opened */}
            {flippedCount > 0 && flippedCount < totalLeaves && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 z-30 bg-gradient-to-r from-black/[0.09] via-black/[0.02] to-black/[0.09] dark:from-black/50 dark:via-black/15 dark:to-black/50"
              />
            )}

            {/* ── Leaf 0: Front Cover <-> Prologue & Index ── */}
            <motion.div
              initial={false}
              animate={{ rotateY: flippedCount > 0 ? -180 : 0 }}
              transition={LEAF_TRANSITION}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: getLeafZIndex(0),
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2"
            >
              {/* Front Face: Book Cover */}
              <div
                onClick={flipNext}
                style={{ backfaceVisibility: 'hidden' }}
                className="group absolute inset-0 rounded-r-2xl rounded-l-[4px] bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] p-10 lg:p-12 flex flex-col justify-between border border-[var(--sc-accent)] shadow-[0_24px_60px_-14px_rgba(var(--sc-ink-rgb),0.28)] cursor-pointer select-none overflow-hidden"
              >
                {/* Book Spine Grooves */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/20 via-white/5 to-transparent" />
                <div className="pointer-events-none absolute inset-y-4 left-4 right-4 border border-[var(--sc-accent-ink)]/15 rounded-xl" />

                <div className="relative z-10 w-8 h-8 flex items-center justify-start">
                  <img src={coverLogo} alt="Priyanshu Rawat logo" className="w-full h-full object-contain" />
                </div>

                <div className="relative z-10 space-y-4">
                  <h3 className="text-4xl lg:text-5xl font-black tracking-tighter leading-[0.96]">
                    THE LONG
                    <br />
                    VERSION.
                  </h3>
                  <p className="text-sm font-light opacity-80 leading-relaxed max-w-xs">
                    From Dehradun chessboards and competitive roots to enterprise architecture, product strategy, and building in public.
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs font-semibold tracking-wide">
                  <span className="opacity-75">Priyanshu Rawat</span>
                  <span className="inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Open book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Back Face: Prologue & Chapter Index (Spread 1 Left) */}
              <div
                onClick={flipPrev}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="group absolute inset-0 rounded-l-2xl rounded-r-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 flex flex-col shadow-[inset_-14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer select-none"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--sc-ink-soft)] font-bold">
                    Contents
                  </span>
                  <span className="text-[10px] font-mono text-[var(--sc-ink-soft)]/70">
                    p. 00
                  </span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-black text-[var(--sc-ink)] tracking-tight mb-3">
                  Story Chapters
                </h3>
                <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light leading-relaxed mb-6">
                  Click any page corner, use arrow keys, or pick a chapter below to flip directly through the story.
                </p>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="divide-y divide-[var(--line)] border-y border-[var(--line)]"
                >
                  {chapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToSpread(chapterToSpread(idx))}
                      className="w-full py-2.5 flex items-center justify-between gap-3 text-left group/row hover:px-1.5 transition-all cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-[var(--sc-ink-soft)] mr-2.5">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[var(--sc-ink)] group-hover/row:underline underline-offset-4">
                          {ch.title}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--sc-ink-soft)] shrink-0 opacity-60 group-hover/row:opacity-100 group-hover/row:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── Leaf 1: Ch 01 (Spread 1 Right) <-> Ch 02 (Spread 2 Left) ── */}
            <motion.div
              initial={false}
              animate={{ rotateY: flippedCount > 1 ? -180 : 0 }}
              transition={LEAF_TRANSITION}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: getLeafZIndex(1),
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2"
            >
              <div
                onClick={flipNext}
                style={{ backfaceVisibility: 'hidden' }}
                className="group absolute inset-0 rounded-r-2xl rounded-l-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 shadow-[inset_14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer overflow-y-auto"
              >
                {renderChapterBody(chapters[0], '01')}
                <CornerCurl direction="next" />
              </div>

              <div
                onClick={flipPrev}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="group absolute inset-0 rounded-l-2xl rounded-r-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 shadow-[inset_-14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer overflow-y-auto"
              >
                {renderChapterBody(chapters[1], '02')}
                <CornerCurl direction="prev" />
              </div>
            </motion.div>

            {/* ── Leaf 2: Ch 03 (Spread 2 Right) <-> Ch 04 (Spread 3 Left) ── */}
            <motion.div
              initial={false}
              animate={{ rotateY: flippedCount > 2 ? -180 : 0 }}
              transition={LEAF_TRANSITION}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: getLeafZIndex(2),
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2"
            >
              <div
                onClick={flipNext}
                style={{ backfaceVisibility: 'hidden' }}
                className="group absolute inset-0 rounded-r-2xl rounded-l-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 shadow-[inset_14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer overflow-y-auto"
              >
                {renderChapterBody(chapters[2], '03')}
                <CornerCurl direction="next" />
              </div>

              <div
                onClick={flipPrev}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="group absolute inset-0 rounded-l-2xl rounded-r-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 shadow-[inset_-14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer overflow-y-auto"
              >
                {renderChapterBody(chapters[3], '04')}
                <CornerCurl direction="prev" />
              </div>
            </motion.div>

            {/* ── Leaf 3: Ch 05 Present (Spread 3 Right) <-> Back Cover ── */}
            <motion.div
              initial={false}
              animate={{ rotateY: flippedCount > 3 ? -180 : 0 }}
              transition={LEAF_TRANSITION}
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                zIndex: getLeafZIndex(3),
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2"
            >
              <div
                onClick={flipNext}
                style={{ backfaceVisibility: 'hidden' }}
                className="group absolute inset-0 rounded-r-2xl rounded-l-[4px] bg-[var(--sc-surface)] border border-[var(--line)] p-8 lg:p-11 shadow-[inset_14px_0_24px_-14px_rgba(var(--sc-ink-rgb),0.1)] cursor-pointer overflow-y-auto"
              >
                {renderChapterBody(chapters[4], '05')}
                <CornerCurl direction="next" />
              </div>

              {/* Back Cover */}
              <div
                onClick={flipPrev}
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="group absolute inset-0 rounded-l-2xl rounded-r-[4px] bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] p-10 lg:p-12 flex flex-col justify-between border border-[var(--sc-accent)] shadow-[0_24px_60px_-14px_rgba(var(--sc-ink-rgb),0.28)] cursor-pointer select-none overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-black/20 via-white/5 to-transparent" />

                <div className="text-[10px] font-mono uppercase tracking-[0.35em] opacity-70">
                  Fin.
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl lg:text-4xl font-black tracking-tight leading-[1.04]">
                    Always shipping
                    <br />
                    something new.
                  </h3>
                  <p className="text-sm font-light opacity-80 leading-relaxed max-w-xs">
                    Thanks for reading the full story. Reopen any spread or start a conversation below.
                  </p>
                  <div onClick={(e) => e.stopPropagation()} className="pt-2">
                    <button
                      type="button"
                      onClick={() => jumpToSpread(1)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--sc-accent-ink)] text-[var(--sc-accent)] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Read Again from Ch. 01</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold opacity-80">
                  <span className="inline-flex items-center gap-1.5 group-hover:-translate-x-1 transition-transform">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Flip back</span>
                  </span>
                  <span>PRIYANSHU RAWAT</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Desktop Flip Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 max-w-[920px] mx-auto">
          <button
            type="button"
            onClick={flipPrev}
            disabled={flippedCount <= 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--surface-strong)] text-xs font-semibold text-[var(--sc-ink)] disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Page</span>
          </button>

          <div className="flex items-center gap-2">
            {spreadLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => jumpToSpread(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                  flippedCount === idx
                    ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] font-semibold'
                    : 'text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] hover:bg-[var(--sc-surface)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? 'Mute page flip sounds' : 'Enable page flip sounds'}
              title={soundEnabled ? 'Sound on' : 'Sound muted'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={flipNext}
              disabled={flippedCount >= totalLeaves}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--surface-strong)] text-xs font-semibold text-[var(--sc-ink)] disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
            >
              <span>Next Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Mobile Single-Page 3D Flip Reader (< md) ─────────────────────────── */}
      <div className="md:hidden">
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handleMobileSwipeEnd}
          className="relative"
          style={{ perspective: '1600px' }}
        >
          <AnimatePresence mode="wait" custom={mobileDir}>
            <motion.article
              key={activeMobileChapter.id}
              custom={mobileDir}
              initial={{
                opacity: 0,
                rotateY: mobileDir > 0 ? 35 : -35,
                x: mobileDir > 0 ? 24 : -24,
              }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{
                opacity: 0,
                rotateY: mobileDir > 0 ? -35 : 35,
                x: mobileDir > 0 ? -24 : 24,
              }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              className="rounded-2xl bg-[var(--sc-surface)] border border-[var(--line)] p-6 sm:p-8 shadow-[0_18px_40px_-14px_rgba(var(--sc-ink-rgb),0.14)] min-h-[420px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase font-mono tracking-[0.22em] text-[var(--sc-ink-soft)] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink)]" />
                    <span>{activeMobileChapter.badge}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--sc-ink-soft)]">
                    0{mobilePageIdx + 1} / 0{chapters.length}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[var(--sc-ink)] tracking-tight leading-[1.15] mb-4">
                  {activeMobileChapter.title}
                </h3>

                <div className="space-y-4 text-sm text-[var(--sc-ink-soft)] font-light leading-relaxed">
                  {activeMobileChapter.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                  {activeMobileChapter.id === 'today' && <TodayActions compact />}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Mobile Controls */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToMobilePage(mobilePageIdx - 1)}
            disabled={mobilePageIdx === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] text-xs font-semibold text-[var(--sc-ink)] disabled:opacity-35 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {chapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  aria-label={`Go to chapter ${idx + 1}`}
                  onClick={() => goToMobilePage(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    mobilePageIdx === idx
                      ? 'w-5 bg-[var(--sc-ink)]'
                      : 'w-1.5 bg-[var(--line)]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? 'Mute page flip sounds' : 'Enable page flip sounds'}
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-[var(--line)] bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3 h-3" />
              ) : (
                <VolumeX className="w-3 h-3" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => goToMobilePage(mobilePageIdx + 1)}
            disabled={mobilePageIdx >= chapters.length - 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] text-xs font-semibold text-[var(--sc-ink)] disabled:opacity-35 cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Subtle lifted corner highlight hinting that clicking/swiping flips the page. */
function CornerCurl({ direction }: { direction: 'next' | 'prev' }) {
  const isNext = direction === 'next';
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 ${
        isNext ? 'right-0 rounded-tl-xl' : 'left-0 rounded-tr-xl'
      } w-7 h-7 bg-gradient-to-br from-transparent via-[var(--line)]/35 to-[var(--line)]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
    />
  );
}
