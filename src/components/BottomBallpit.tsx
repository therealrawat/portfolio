import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Ballpit from './reactbits/Ballpit';

const BOTTOM_BALL_COLORS = ['#ffffff', '#f4f4f5', '#e4e4e7', '#fafafa'];

interface BottomBallpitProps {
  revealAnchorId?: string;
}

export default function BottomBallpit({
  revealAnchorId = 'bottom-ballpit-trigger',
}: BottomBallpitProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [ballCount, setBallCount] = useState(2);
  const [resetKey, setResetKey] = useState(0);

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

  useEffect(() => {
    const anchorEl = document.getElementById(revealAnchorId);
    if (!anchorEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsRevealed(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(anchorEl);
    return () => observer.disconnect();
  }, [revealAnchorId]);

  useEffect(() => {
    let raf = 0;

    const updateReveal = () => {
      raf = 0;
      const sectionEl = sectionRef.current;
      const backdropEl = backdropRef.current;
      const watermarkEl = watermarkRef.current;
      if (!sectionEl || !backdropEl || !watermarkEl) return;

      if (reducedMotion) {
        backdropEl.style.opacity = '1';
        watermarkEl.style.opacity = '1';
        watermarkEl.style.transform = 'none';
        return;
      }

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const sectionH = Math.max(sectionEl.offsetHeight, 1);
      const progress = Math.min(
        1,
        Math.max(0, 1 - (maxScroll - window.scrollY) / sectionH)
      );

      backdropEl.style.opacity = String(0.45 + progress * 0.55);
      watermarkEl.style.opacity = String(0.25 + progress * 0.75);
      watermarkEl.style.transform = `translate3d(0, ${((1 - progress) * 28).toFixed(2)}px, 0) scale(${(
        0.96 +
        progress * 0.04
      ).toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateReveal);
    };

    updateReveal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive Ballpit Stage"
      className="sticky bottom-0 z-0 h-[68dvh] sm:h-[72dvh] min-h-[420px] w-full overflow-hidden bg-black text-white"
    >
      {/* Subtle monochrome display watermark behind floating spheres */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none will-change-[transform,opacity]"
      >
        {/* <span className="text-[18vw] sm:text-[15vw] font-black uppercase tracking-tighter leading-none text-white/[0.06]">
          PRIYANSHU.
        </span> */}
      </div>

      {/* Theme-independent White-on-Black Ballpit */}
      <div ref={backdropRef} className="absolute inset-0 z-10 will-change-[opacity]">
        <Ballpit
          count={2}
          colors={BOTTOM_BALL_COLORS}
          material="satin"
          minSize={isMobile ? 0.55 : 0.65}
          maxSize={isMobile ? 0.95 : 1.15}
          gravity={0}
          friction={0.998}
          wallBounce={0.96}
          bounce={0.92}
          depth={2.2}
          drift={0.55}
          followCursor
          cursorSize={isMobile ? 0.72 : 1.0}
          grab
          clickEffect="burst"
          lightColor="#ffffff"
          lightIntensity={1.15}
          exposure={1.0}
          shadows={0.65}
          intro={false}
          paused={!isRevealed}
          spawnOnCollision
          maxCount={isMobile ? 128 : 250}
          resetKey={resetKey}
          onCountChange={setBallCount}
        />
      </div>

      {/* Subtle interactive HUD */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-5 z-20 px-6 md:px-12 flex items-center justify-between max-w-7xl mx-auto">


        <div className="pointer-events-auto flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-white/75 select-none">
            {String(ballCount).padStart(2, '0')} {ballCount === 1 ? 'sphere' : 'spheres'}
          </span>
          {ballCount > 2 && (
            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              onMouseUp={(e) => e.currentTarget.blur()}
              title="Reset to 2 spheres"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/75 hover:text-white hover:border-white/45 transition-colors cursor-pointer font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
