import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Lanyard from './reactbits/Lanyard';
import Experience from './Experience';
import CodeBackdrop from './CodeBackdrop';
import ProximityText from './ProximityText';
import aboutMeSource from './AboutMe.tsx?raw';


export default function AboutMe() {
  const quickSectionRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-ink)] relative selection:bg-[var(--sc-ink)]/15 selection:text-[var(--sc-ink)] transition-colors duration-300">
      {/* Full-screen 3D Lanyard Hero hanging directly from the very top of the screen */}
      <div className="w-full h-screen relative overflow-hidden">
        <CodeBackdrop code={aboutMeSource} className="absolute inset-0 z-0" />
        <div className="relative z-10 w-full h-full">
          <Lanyard
            frontImage="/card-front.jpeg"
            backImage="/card-back.png"
            strapImage="/strap.png"
            cardColor="#f8f7f4"
            strapColor="#141414"
            finish="matte"
            metal="silver"
            orientation="portrait"
            size={0.65}
            strapLength={0.32}
            breeze={0.35}
            elasticity={0.45}
            damping={0.45}
            interactive={true}
            intro={true}
          />
        </div>
      </div>

      {/* Quick Version Section */}
      <section ref={quickSectionRef} className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 md:px-16 pt-12 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-[var(--sc-ink-soft)] font-bold">
            <span className="w-10 h-[1px] bg-[var(--line)]" />
            <ProximityText label="The quick version" variant="label" containerRef={quickSectionRef} />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[var(--sc-ink)] tracking-tight leading-[1.05]">
            <ProximityText label="Hey, I'm Priyanshu." variant="heading" containerRef={quickSectionRef} />
          </h2>

          <div className="space-y-6 text-lg sm:text-xl md:text-2xl text-[var(--sc-ink-soft)] font-light leading-relaxed">
            <p>
              <ProximityText
                label="I've been fascinated by how things work on the web for as long as I can remember. These days I'm a "
                variant="body"
                containerRef={quickSectionRef}
              />
              <span className="text-[var(--sc-ink)] font-normal">
                <ProximityText label="Senior Software Engineer" variant="subheading" containerRef={quickSectionRef} />
              </span>
              <ProximityText
                label=" at TestingXperts. After hours, I partner with founders and businesses to design, validate, and build web apps from scratch."
                variant="body"
                containerRef={quickSectionRef}
              />
            </p>
            <p>
              <ProximityText
                label="In my spare time I build small things online, write, and help people pressure-test their product ideas before they spend a year building the wrong thing. I also post the odd thing on "
                variant="body"
                containerRef={quickSectionRef}
              />
              <a
                href="https://youtube.com/@lowwhiskey"
                target="_blank"
                rel="noopener noreferrer"
                className="group/yt inline-flex items-center gap-0.5 text-[var(--sc-ink)] font-normal underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--sc-ink)] transition-all"
              >
                <ProximityText label="You Tube" variant="subheading" containerRef={quickSectionRef} />
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/yt:translate-x-0.5 group-hover/yt:-translate-y-0.5" />
              </a>
              <ProximityText label="." variant="body" containerRef={quickSectionRef} />
            </p>
          </div>
        </motion.div>
      </section>

      <Experience />


    </div>
  );
}
