import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/theme';
import { navigateTo } from '../utils/navigation';
import Ballpit from './reactbits/Ballpit';
import BlurText from './reactbits/BlurText';
import ProximityText from './ProximityText';

const DARK_COLORS = ['#18181b', '#27272a', '#3f3f46', '#52525b', '#71717a', '#d4d4d8'];
const LIGHT_COLORS = ['#ffffff', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa'];

const HERO_ROLES = ['Sr. Software Engineer', 'wannabe Product Manager'] as const;

export default function Hero() {
  const { theme } = useTheme();
  const heroRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isCovered, setIsCovered] = useState(false);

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
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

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

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id) || document.getElementById('tech');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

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
          colors={isDark ? DARK_COLORS : LIGHT_COLORS}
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
          lightIntensity={isDark ? 1.15 : 0.85}
          exposure={isDark ? 0.96 : 1.06}
          shadows={isDark ? 0.65 : 0.55}
          intro
          paused={isCovered}
        />
      </div>

      {/* Soft radial contrast scrim behind center copy for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(var(--sc-canvas-rgb), 0.76) 0%, rgba(var(--sc-canvas-rgb), 0.42) 48%, rgba(var(--sc-canvas-rgb), 0) 80%)',
        }}
      />

      {/* Editorial Hero Foreground */}
      <div
        ref={contentRef}
        className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center px-6 pt-20 pb-20 text-center select-none will-change-[transform,opacity]"
      >
        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
          {/* Eyebrow */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[var(--sc-ink-soft)] font-bold"
          >
            <span className="w-8 sm:w-10 h-[1px] bg-[var(--line)]" />
            <ProximityText
              label="Senior Full-Stack & AI Engineer"
              variant="label"
              containerRef={heroRef}
            />
            <span className="w-8 sm:w-10 h-[1px] bg-[var(--line)]" />
          </motion.div>

          {/* Headline + Dual Identity */}
          <div className="space-y-1 sm:space-y-2">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tight text-[var(--sc-ink)] leading-[1.02]">
              {reducedMotion ? (
                <span>I&apos;m Priyanshu Rawat</span>
              ) : (
                <BlurText
                  text="I'm Priyanshu Rawat"
                  delay={55}
                  animateBy="words"
                  direction="bottom"
                  className="justify-center"
                />
              )}
            </h1>

            <div className="min-h-[2.75rem] sm:min-h-[4rem] md:min-h-[4.5rem] flex items-center justify-center py-1">
              {reducedMotion ? (
                <span className="font-serif-accent italic font-normal text-2xl sm:text-4xl md:text-5xl leading-[1.2] text-[var(--sc-ink-soft)]">
                  Sr. Software Engineer · wannabe Product Manager
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.button
                    key={HERO_ROLES[roleIndex]}
                    type="button"
                    onClick={() => setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)}
                    title="Switch perspective"
                    initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-auto cursor-pointer font-serif-accent italic font-normal text-3xl sm:text-5xl md:text-[3.75rem] leading-[1.2] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors focus:outline-none"
                  >
                    {HERO_ROLES[roleIndex]}
                  </motion.button>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Subtext */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base md:text-lg text-[var(--sc-ink-soft)] font-light leading-relaxed max-w-xl mx-auto"
          >
            Architecting resilient microservices, interactive WebGL experiences, and AI-driven
            products moving from code to product strategy.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              onMouseUp={(e) => e.currentTarget.blur()}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--sc-accent)] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--sc-accent-ink)] shadow-[0_12px_30px_rgba(var(--sc-ink-rgb),0.16)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('about')}
              onMouseUp={(e) => e.currentTarget.blur()}
              className="group inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)]/80 backdrop-blur-md px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--sc-ink)] hover:border-[var(--sc-ink)]/40 hover:bg-[var(--surface-strong)] transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              <span>About Me</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--sc-ink-soft)] group-hover:text-[var(--sc-ink)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
