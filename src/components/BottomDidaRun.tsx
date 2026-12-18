import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { preloadDidaAssets } from './didaRun/didaAssets';
import { DidaRunnerEngine } from './didaRun/didaEngine';

interface BottomDidaRunProps {
  revealAnchorId?: string;
}

export default function BottomDidaRun({
  revealAnchorId = 'bottom-ballpit-trigger',
}: BottomDidaRunProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<DidaRunnerEngine | null>(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const anchorEl = document.getElementById(revealAnchorId);
    if (!anchorEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsRevealed(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '220px 0px' },
    );
    observer.observe(anchorEl);
    return () => observer.disconnect();
  }, [revealAnchorId]);

  useEffect(() => {
    void preloadDidaAssets(() => {
      const canvasEl = canvasRef.current;
      const engine = engineRef.current;
      if (!canvasEl || !engine) return;
      const ctx = canvasEl.getContext('2d');
      if (ctx) {
        engine.render(ctx);
      }
    });
  }, []);

  // Scroll parallax reveal fade
  useEffect(() => {
    let raf = 0;

    const updateReveal = () => {
      raf = 0;
      const sectionEl = sectionRef.current;
      const stageEl = stageRef.current;
      if (!sectionEl || !stageEl) return;

      if (reducedMotion) {
        stageEl.style.opacity = '1';
        return;
      }

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const sectionH = Math.max(sectionEl.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, 1 - (maxScroll - window.scrollY) / sectionH));
      stageEl.style.opacity = String(0.5 + progress * 0.5);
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

  // Endless runner animation loop & responsive canvas sizing
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const canvasEl = canvasRef.current;
    if (!sectionEl || !canvasEl) return;

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    if (!engineRef.current) {
      engineRef.current = new DidaRunnerEngine();
    }
    const engine = engineRef.current;

    const syncCanvasSize = () => {
      const rect = sectionEl.getBoundingClientRect();
      engine.setLogicalWidth(rect.width, rect.height);
      const dims = engine.getLogicalDimensions();
      if (canvasEl.width !== dims.width || canvasEl.height !== dims.height) {
        canvasEl.width = dims.width;
        canvasEl.height = dims.height;
      }
      engine.render(ctx);
    };

    syncCanvasSize();
    const resizeObs = new ResizeObserver(syncCanvasSize);
    resizeObs.observe(sectionEl);

    if (reducedMotion || !isRevealed) {
      return () => {
        resizeObs.disconnect();
      };
    }

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!document.hidden) {
        engine.update(dt);
        engine.render(ctx);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
    };
  }, [isRevealed, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Garhwali Dida Endless Run"
      className="sticky bottom-0 z-0 h-[54dvh] sm:h-[58dvh] min-h-[336px] w-full overflow-hidden bg-[#12110F] text-[#EFE9DE]"
    >
      <div
        ref={stageRef}
        className="relative h-full w-full will-change-[opacity]"
      >
        <canvas
          ref={canvasRef}
          onClick={() => engineRef.current?.triggerManualJump()}
          aria-label="Pixel-art Garhwali Dida running and jumping across seasonal Himalayan trails"
          className="block h-full w-full object-cover cursor-pointer select-none"
          style={{ imageRendering: 'pixelated' }}
        />

        {/* Top feather edge so upper sheet transitions softly into the Himalayan sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/35 to-transparent"
        />
      </div>

      {/* Arcade link */}
      <div className="pointer-events-none absolute inset-x-0 top-4 sm:top-5 z-20 px-6 md:px-12 hidden sm:flex items-center justify-start max-w-7xl mx-auto">
        <a
          href="https://garhwali-dida.pages.dev/"
          target="_blank"
          rel="noopener noreferrer"
          onMouseUp={(e) => e.currentTarget.blur()}
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/85 hover:text-white hover:border-white/45 transition-colors"
        >
          <span>Play Arcade</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </section>
  );
}
