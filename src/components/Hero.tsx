import { useEffect, useRef, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import ProximityText from './ProximityText';
import Lanyard from './reactbits/Lanyard';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  return (
      <section
        ref={heroRef}
        className="min-h-[100dvh] flex flex-col justify-center relative z-20 px-6 md:px-20 pt-28 pb-16 bg-[var(--sc-canvas)] transition-colors duration-300"
      >
        {/* 3D Interactive Profile Card on desktop only (omitted on small devices) */}
        {isDesktop && (
          <div className="hidden lg:block lg:absolute lg:top-0 lg:left-0 lg:right-0 lg:h-[180dvh] z-30 pointer-events-none">
            <Lanyard
              frontImage="/card-front.jpeg"
              backImage="/card-back.png"
              strapImage="/strap.png"
              cardColor="#f8f7f4"
              strapColor="#141414"
              finish="matte"
              metal="silver"
              orientation="portrait"
              anchor="right"
              size={0.62}
              strapLength={0.3}
              breeze={0.35}
              elasticity={0.45}
              damping={0.45}
              interactive={true}
              passthrough={true}
              extendCanvas={true}
              intro={true}
            />
          </div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-7xl mx-auto w-full"
        >
          {/* Role & Direction Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[var(--sc-ink-soft)] font-medium mb-6 select-none pointer-events-auto"
          >
            <span className="w-6 sm:w-8 h-[1px] bg-[var(--line)] shrink-0" />
            <ProximityText
              label="Senior Software Engineer · Moving Into Product"
              variant="label"
              containerRef={heroRef}
            />
          </motion.div>

          {/* Impact Headline with VariableProximity */}
          <motion.div variants={itemVariants} className="mb-8 select-none">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[var(--sc-ink)] leading-[0.92] tracking-tighter">
              <div className="pointer-events-auto inline-block">
                <ProximityText label="SOLVING" variant="display" containerRef={heroRef} />
              </div>
              <br />
              <span
                className="pointer-events-auto inline-block text-transparent transition-all duration-500"
                style={{
                  WebkitTextStroke: '1.5px rgba(var(--sc-ink-rgb), 0.35)',
                }}
              >
                <ProximityText label="OPERATIONAL" variant="display" containerRef={heroRef} />
              </span>{' '}
              <br />
              <div className="pointer-events-auto inline-block">
                <ProximityText label="DEBT." variant="display" containerRef={heroRef} />
              </div>
            </h1>
          </motion.div>

          {/* Narrative & CTAs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-8 border-t border-[var(--line)]">
            <motion.div
              variants={itemVariants}
              className="text-lg md:text-xl lg:text-2xl text-[var(--sc-ink-soft)] max-w-2xl leading-relaxed font-light pointer-events-auto"
            >
            <ProximityText
                label="I bridge the gap between complex engineering systems and strategic product growth. Designing resilient microservices and AI-driven products that deliver measurable business value."
                variant="body"
                containerRef={heroRef}
                className="text-[var(--sc-ink-soft)] font-light"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pointer-events-auto shrink-0">
              {/* Primary CTA */}
              <button
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] font-bold uppercase text-xs tracking-widest overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(var(--sc-ink-rgb),0.18)] rounded-xl cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <ProximityText label="Let's Connect" variant="label" containerRef={heroRef} />
                  <MoveUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 text-[var(--sc-accent-ink)]" />
                </span>
                <div className="absolute inset-0 bg-[var(--sc-ink)]/15 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative Monogram (contained inside its own overflow wrapper so Lanyard never clips vertically) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <div className="absolute -bottom-16 -right-10 text-[18vw] font-black text-[var(--sc-ink)]/[0.03]">
            PM+ENG
          </div>
        </div>
      </section>
      );
}
