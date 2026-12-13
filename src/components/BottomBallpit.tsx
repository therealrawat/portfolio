import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Ballpit from './reactbits/Ballpit';

const RPS_BALL_COLORS = ['#f8f9fa', '#1a1a1a', '#a52c27'];
const RPS_LABELS = ['White', 'Black', 'Red'] as const;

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
  const [rpsCounts, setRpsCounts] = useState<[number, number, number]>([2, 2, 2]);
  const [winnerIndex, setWinnerIndex] = useState<number | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const handleRpsUpdate = (counts: [number, number, number], winner: number | null) => {
    setRpsCounts(counts);
    setWinnerIndex(winner);
  };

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

      {/* Theme-independent White / Black / Red RPS Ballpit on Black */}
      <div ref={backdropRef} className="absolute inset-0 z-10 will-change-[opacity]">
        <Ballpit
          count={6}
          colors={RPS_BALL_COLORS}
          material="satin"
          minSize={isMobile ? 0.52 : 0.62}
          maxSize={isMobile ? 0.88 : 1.04}
          gravity={0}
          friction={0.998}
          wallBounce={0.96}
          bounce={0.92}
          depth={1.8}
          drift={0.4}
          followCursor={false}
          grab={false}
          clickEffect="none"
          lightColor="#ffffff"
          lightIntensity={1.35}
          exposure={1.08}
          shadows={0.65}
          intro={false}
          paused={!isRevealed}
          rpsMode
          maxCount={isMobile ? 96 : 160}
          resetKey={resetKey}
          onRpsUpdate={handleRpsUpdate}
        />
      </div>

      {/* Subtle autonomous RPS HUD */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-5 z-20 px-6 md:px-12 flex items-center justify-end max-w-7xl mx-auto">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {winnerIndex !== null && (
            <span className="rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-white/85 select-none">
              {RPS_LABELS[winnerIndex]} wins
            </span>
          )}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/80 select-none">
            <span className="inline-flex items-center gap-1.5" title="White">
              <span className="h-2 w-2 rounded-full bg-[#f8f9fa]" />
              {String(rpsCounts[0]).padStart(2, '0')}
            </span>
            <span className="inline-flex items-center gap-1.5" title="Black">
              <span className="h-2 w-2 rounded-full bg-[#1a1a1a] ring-1 ring-white/45" />
              {String(rpsCounts[1]).padStart(2, '0')}
            </span>
            <span className="inline-flex items-center gap-1.5" title="Red">
              <span className="h-2 w-2 rounded-full bg-[#a52c27]" />
              {String(rpsCounts[2]).padStart(2, '0')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            onMouseUp={(e) => e.currentTarget.blur()}
            title="Restart 6-sphere RPS battle"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/75 hover:text-white hover:border-white/45 transition-colors cursor-pointer font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{winnerIndex !== null ? 'Replay' : 'Restart'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
