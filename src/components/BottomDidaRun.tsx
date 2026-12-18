import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { preloadDidaAssets } from './didaRun/didaAssets';
import { DidaRunnerEngine, SEASONS, type SeasonMeta } from './didaRun/didaEngine';
import type { DidaCharacter } from './didaRun/didaSprite';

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
  const [character, setCharacter] = useState<DidaCharacter>('dida');
  const [season, setSeason] = useState<SeasonMeta>(SEASONS[0]);
  const [kafals, setKafals] = useState(0);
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

  // Keep engine synced with selected character
  useEffect(() => {
    engineRef.current?.setCharacter(character);
  }, [character]);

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
      engineRef.current = new DidaRunnerEngine({
        onSeasonChange: setSeason,
        onKafalCollect: setKafals,
      });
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
      className="sticky bottom-0 z-0 h-[68dvh] sm:h-[72dvh] min-h-[420px] w-full overflow-hidden bg-[#12110F] text-[#EFE9DE]"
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

      {/* Minimal arcade telemetry & controls HUD */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-5 z-20 px-6 md:px-12 flex flex-wrap items-center justify-between gap-2 max-w-7xl mx-auto">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => engineRef.current?.cycleSeason()}
            onMouseUp={(e) => e.currentTarget.blur()}
            title="Click to cycle Garhwal season"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/90 hover:border-white/40 transition-colors cursor-pointer select-none"
          >
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: season.accentHex }}
            />
            <span>
              {season.garhwali} · {season.label}
            </span>
          </button>

          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/85 tabular-nums select-none"
            title="Wild Kafals gathered"
          >
            <span className="h-2 w-2 rounded-full bg-[#E0243C]" />
            <span>{String(kafals).padStart(2, '0')} Kafals</span>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-black/70 backdrop-blur-md p-0.5 select-none"
            role="group"
            aria-label="Runner character"
          >
            {(['dida', 'dadi'] as const).map((char) => {
              const active = character === char;
              return (
                <button
                  key={char}
                  type="button"
                  onClick={() => setCharacter(char)}
                  onMouseUp={(e) => e.currentTarget.blur()}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFE9DE] text-[#161513] font-semibold'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {char}
                </button>
              );
            })}
          </div>

          <a
            href="https://garhwali-dida.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseUp={(e) => e.currentTarget.blur()}
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/85 hover:text-white hover:border-white/45 transition-colors"
          >
            <span>Play Arcade</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
