import { motion, type Variants } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import BlurText from './reactbits/BlurText';

export default function Hero() {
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
    <section className="min-h-[100dvh] flex flex-col justify-center relative overflow-x-clip px-6 md:px-20 pt-28 pb-16 bg-[var(--sc-canvas)] transition-colors duration-300">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto w-full"
      >
        {/* Impact Headline with ReactBits Decrypted Text */}
        <motion.div variants={itemVariants} className="mb-8 select-none">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[var(--sc-ink)] leading-[0.92] tracking-tighter">
            <div className="pointer-events-auto inline-block">
              <DecryptedText
                text="SOLVING"
                speed={35}
                maxIterations={10}
                animateOn="view"
                encryptedClassName="text-[var(--sc-ink-soft)]"
              />
            </div>
            <br />
            <span
              className="text-transparent transition-all duration-500"
              style={{
                WebkitTextStroke: '1.5px rgba(var(--sc-ink-rgb), 0.35)',
              }}
            >
              OPERATIONAL
            </span>{' '}
            <br />
            <div className="pointer-events-auto inline-block">
              <DecryptedText
                text="DEBT."
                speed={40}
                maxIterations={10}
                animateOn="view"
                encryptedClassName="text-[var(--sc-ink-soft)]"
              />
            </div>
          </h1>
        </motion.div>

        {/* Narrative & CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-8 border-t border-[var(--line)]">
          <motion.div
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-[var(--sc-ink-soft)] max-w-2xl leading-relaxed font-light"
          >
            <BlurText
              text="I bridge the gap between complex engineering systems and strategic product growth. Designing resilient microservices and AI-driven products that deliver measurable business value."
              delay={40}
              animateBy="words"
              direction="bottom"
              className="text-[var(--sc-ink-soft)] font-light"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pointer-events-auto">
            {/* Primary CTA */}
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] font-bold uppercase text-xs tracking-widest overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(var(--sc-ink-rgb),0.18)] rounded-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Connect
                <MoveUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 text-[var(--sc-accent-ink)]" />
              </span>
              <div className="absolute inset-0 bg-[var(--sc-ink)]/15 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Monogram */}
      <div className="absolute -bottom-16 -right-10 text-[18vw] font-black text-[var(--sc-ink)]/[0.03] pointer-events-none select-none z-0">
        PM+ENG
      </div>
    </section>
  );
}
