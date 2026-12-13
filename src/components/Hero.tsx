import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Ballpit from './reactbits/Ballpit';

const HERO_BALL_COLORS = ['#ffffff', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa'];

const BASE_PILL_WIDTHS = [48, 34, 72, 58] as const;

function formatIstTime(date: Date): string {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
    return `My local time: ${formatted} GMT+05:30`;
  } catch {
    return 'My local time: GMT+05:30';
  }
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [isCovered, setIsCovered] = useState(false);
  const [localTime, setLocalTime] = useState(() => formatIstTime(new Date()));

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
    const interval = window.setInterval(() => {
      setLocalTime(formatIstTime(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let raf = 0;

    const updateParallax = () => {
      raf = 0;
      const heroEl = heroRef.current;
      const backdropEl = backdropRef.current;
      const contentEl = contentRef.current;
      if (!heroEl || !backdropEl || !contentEl) return;

      if (reducedMotion) {
        backdropEl.style.opacity = '1';
        contentEl.style.opacity = '1';
        contentEl.style.transform = 'none';
        return;
      }

      const height = Math.max(heroEl.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      const covered = window.scrollY >= height + 24;
      setIsCovered((prev) => (prev === covered ? prev : covered));

      backdropEl.style.opacity = String(1 - progress * 0.55);
      contentEl.style.opacity = String(1 - progress * 0.72);
      contentEl.style.transform = `translate3d(0, ${(-progress * 36).toFixed(2)}px, 0) scale(${(
        1 -
        progress * 0.04
      ).toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      pillRefs.current.forEach((el, idx) => {
        if (el) el.style.width = `${BASE_PILL_WIDTHS[idx]}px`;
      });
      return;
    }

    let raf = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const updatePills = () => {
      raf = 0;
      pillRefs.current.forEach((el, idx) => {
        if (!el) return;
        const base = BASE_PILL_WIDTHS[idx];
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(pointerX - cx, pointerY - cy);
        const radius = 170;
        const influence = Math.max(0, 1 - dist / radius);
        const extra = influence * influence * 38;
        el.style.width = `${(base + extra).toFixed(1)}px`;
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!raf) raf = requestAnimationFrame(updatePills);
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      if (!raf) raf = requestAnimationFrame(updatePills);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion, isMobile]);

  const scrollToWork = () => {
    const target = document.getElementById('projects') || document.getElementById('tech');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillClass =
    'inline-block align-middle h-[1.25em] rounded-full border border-[var(--sc-ink)]/65 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';

  return (
    <section
      ref={heroRef}
      id="hero"
      className="sticky top-0 z-0 h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[var(--sc-canvas)] text-[var(--sc-ink)] transition-colors duration-300"
    >
      {/* Interactive WebGL2 Ballpit backdrop */}
      <div ref={backdropRef} className="absolute inset-0 z-0 will-change-[opacity]">
        <Ballpit
          count={isMobile ? 52 : 92}
          colors={HERO_BALL_COLORS}
          material="satin"
          minSize={isMobile ? 0.38 : 0.44}
          maxSize={isMobile ? 0.82 : 1.02}
          gravity={0}
          friction={0.996}
          wallBounce={0.95}
          bounce={0.88}
          depth={2.6}
          drift={0.35}
          followCursor
          cursorSize={isMobile ? 0.72 : 1.0}
          grab
          clickEffect="burst"
          lightColor="#ffffff"
          lightIntensity={0.85}
          exposure={1.06}
          shadows={0.55}
          intro
          paused={isCovered}
        />
      </div>

      {/* Soft radial contrast scrim behind editorial copy for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background: isMobile
            ? 'radial-gradient(ellipse 86% 44% at 50% 52%, rgba(var(--sc-canvas-rgb), 0.78) 0%, rgba(var(--sc-canvas-rgb), 0.36) 55%, rgba(var(--sc-canvas-rgb), 0) 85%)'
            : 'radial-gradient(ellipse 46% 36% at 64% 55%, rgba(var(--sc-canvas-rgb), 0.8) 0%, rgba(var(--sc-canvas-rgb), 0.42) 56%, rgba(var(--sc-canvas-rgb), 0) 88%)',
        }}
      />

      {/* Minimal 3-line Editorial Bio + Bottom Bar */}
      <div
        ref={contentRef}
        className="pointer-events-none relative z-10 flex h-full w-full flex-col justify-between px-6 sm:px-10 md:px-14 pt-24 pb-6 select-none will-change-[transform,opacity]"
      >
        {/* Spacer for top nav balance */}
        <div aria-hidden="true" className="h-4" />

        {/* Right-aligned editorial statement on desktop, centered on mobile */}
        <div className="w-full max-w-6xl mx-auto flex justify-center md:justify-end md:pr-[4%] lg:pr-[8%] translate-y-4 sm:translate-y-8">
          <h1 className="text-[13px] sm:text-[15px] md:text-[15.5px] font-normal tracking-[-0.015em] text-[var(--sc-ink)] leading-[1.95] text-left space-y-0.5 max-w-full">
            <span className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2">
              <span>Priyanshu Rawat</span>
              <span
                ref={(el) => {
                  pillRefs.current[0] = el;
                }}
                aria-hidden="true"
                className={pillClass}
                style={{ width: `${BASE_PILL_WIDTHS[0]}px` }}
              />
              <span>5 YOE</span>
              <span
                ref={(el) => {
                  pillRefs.current[1] = el;
                }}
                aria-hidden="true"
                className={pillClass}
                style={{ width: `${BASE_PILL_WIDTHS[1]}px` }}
              />
              <span>Sr. Engineer</span>
            </span>

            <span className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2">
              <span className="text-[var(--sc-ink-soft)]">currently at</span>
              <span
                ref={(el) => {
                  pillRefs.current[2] = el;
                }}
                aria-hidden="true"
                className={pillClass}
                style={{ width: `${BASE_PILL_WIDTHS[2]}px` }}
              />
              <span>TestingXperts</span>
            </span>

            <span className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2">
              <span className="text-[var(--sc-ink-soft)]"> MCA</span>
              <span
                ref={(el) => {
                  pillRefs.current[3] = el;
                }}
                aria-hidden="true"
                className={pillClass}
                style={{ width: `${BASE_PILL_WIDTHS[3]}px` }}
              />
              <span>Product Manager</span>
            </span>
          </h1>
        </div>

        {/* Bottom strip: local time (left) + view work (center) */}
        <div className="relative flex items-center justify-center sm:justify-between w-full max-w-7xl mx-auto">
          <span className="hidden sm:inline-block text-[11px] font-normal tracking-tight text-[var(--sc-ink-soft)] tabular-nums">
            {localTime}
          </span>

          <button
            type="button"
            onClick={scrollToWork}
            onMouseUp={(e) => e.currentTarget.blur()}
            className="pointer-events-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-normal tracking-tight text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer focus:outline-none py-1 px-2"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span>view work</span>
          </button>

          <span aria-hidden="true" className="hidden sm:inline-block w-36" />
        </div>
      </div>
    </section>
  );
}
