import { motion, type Variants } from 'framer-motion';
import { MoveUpRight } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';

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
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6 md:px-20 pt-28 pb-16 bg-[#f7f4f0]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto w-full"
      >
        {/* Availability Badge */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8 flex-wrap pointer-events-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#eeede9] border border-[#deddd8] rounded-xl text-xs text-[#141414]">
            <span className="w-2 h-2 rounded-full bg-[#141414] animate-pulse" />
            <ShinyText text="Open to Strategic Engineering & Product Roles" speed={3.5} className="font-semibold text-xs" />
          </div>
        </motion.div>

        {/* Impact Headline with ReactBits Decrypted Text */}
        <motion.div variants={itemVariants} className="mb-8 select-none">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[#141414] leading-[0.92] tracking-tighter">
            <div className="pointer-events-auto inline-block">
              <DecryptedText
                text="SOLVING"
                speed={35}
                maxIterations={10}
                animateOn="view"
                encryptedClassName="text-[#5b5a57]"
              />
            </div>
            <br />
            <span
              className="text-transparent transition-all duration-500"
              style={{
                WebkitTextStroke: '1.5px rgba(20,20,20,0.35)',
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
                encryptedClassName="text-[#5b5a57]"
              />
            </div>
          </h1>
        </motion.div>

        {/* Narrative & CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pt-8 border-t border-[#deddd8]">
          <motion.div
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-[#5b5a57] max-w-2xl leading-relaxed font-light"
          >
            <BlurText
              text="I bridge the gap between complex engineering systems and strategic product growth. Designing resilient microservices and AI-driven products that deliver measurable business value."
              delay={40}
              animateBy="words"
              direction="bottom"
              className="text-[#5b5a57] font-light"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pointer-events-auto">
            {/* Primary CTA */}
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-[#141414] text-[#f8f7f4] font-bold uppercase text-xs tracking-widest overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(20,20,20,0.18)] rounded-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's Connect
                <MoveUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 text-[#f8f7f4]" />
              </span>
              <div className="absolute inset-0 bg-black/20 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Monogram */}
      <div className="absolute -bottom-16 -right-10 text-[18vw] font-black text-[#141414]/[0.03] pointer-events-none select-none z-0">
        PM+ENG
      </div>
    </section>
  );
}
