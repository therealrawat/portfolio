import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/theme';
import type { LogoRigHandle } from './LogoModel';
import TextSteps from './TextSteps';
import { useScrollTimeline } from './useScrollTimeline';

const SceneCanvas = lazy(() => import('./SceneCanvas'));

function SceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <div className="h-24 w-24 rounded-full border border-[var(--line)] bg-[var(--sc-surface)]/40 animate-pulse" />
    </div>
  );
}

/**
 * Single continuous scroll-driven landing scene (`scene-track` -> `scene-pin`).
 * Maintains the portfolio's monochrome black & white color harmony in both themes
 * before releasing smoothly into the following page sections.
 */
export default function SceneTrack() {
  const { theme } = useTheme();
  const trackRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroRoleARef = useRef<HTMLSpanElement>(null);
  const heroRoleBRef = useRef<HTMLSpanElement>(null);
  const [rig, setRig] = useState<LogoRigHandle | null>(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mobileMq.addEventListener('change', onMobile);
    motionMq.addEventListener('change', onMotion);
    return () => {
      mobileMq.removeEventListener('change', onMobile);
      motionMq.removeEventListener('change', onMotion);
    };
  }, []);

  const handleRigReady = useCallback((nextRig: LogoRigHandle) => {
    setRig(nextRig);
  }, []);

  useScrollTimeline({
    trackRef,
    glowRef,
    stepRefs,
    heroRoleARef,
    heroRoleBRef,
    rig,
    isMobile,
    reducedMotion,
    theme,
  });

  const scrollToSelectedWork = () => {
    const target = document.getElementById('projects') || document.getElementById('tech');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  if (reducedMotion) {
    return (
      <section
        ref={trackRef}
        className="scene-track relative bg-[var(--sc-canvas)] text-[var(--sc-ink)] transition-colors duration-300"
      >
        <TextSteps
          stepRefs={stepRefs}
          heroRoleARef={heroRoleARef}
          heroRoleBRef={heroRoleBRef}
          reducedMotion={true}
          onExploreClick={scrollToSelectedWork}
        />
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="scene-track relative h-[400vh] md:h-[600vh] bg-[var(--sc-canvas)] text-[var(--sc-ink)] transition-colors duration-300"
    >
      <div className="scene-pin sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Background: theme-matched monochrome base + GPU-composited radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[var(--sc-canvas)] transition-colors duration-300 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)',
          }}
        >
          <div
            ref={glowRef}
            className="absolute left-0 top-0 h-[72vmax] w-[72vmax] rounded-full will-change-[transform,opacity]"
            style={{
              background:
                theme === 'dark'
                  ? 'radial-gradient(circle, rgba(var(--sc-ink-rgb), 0.14) 0%, rgba(var(--sc-ink-rgb), 0.03) 45%, transparent 72%)'
                  : 'radial-gradient(circle, rgba(var(--sc-ink-rgb), 0.07) 0%, rgba(var(--sc-ink-rgb), 0.02) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(var(--sc-ink-rgb), 0.45) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              transform: 'translateZ(0)',
            }}
          />
        </div>

        {/* Lazy-loaded transparent WebGL Canvas holding /public/logo.svg (or /public/logo.glb) */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <Suspense fallback={<SceneFallback />}>
            <SceneCanvas isMobile={isMobile} onRigReady={handleRigReady} />
          </Suspense>
        </div>

        {/* Absolutely positioned crossfaded text steps */}
        <TextSteps
          stepRefs={stepRefs}
          heroRoleARef={heroRoleARef}
          heroRoleBRef={heroRoleBRef}
          reducedMotion={false}
          onExploreClick={scrollToSelectedWork}
        />
      </div>
    </section>
  );
}
