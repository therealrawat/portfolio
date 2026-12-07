import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Lanyard from './reactbits/Lanyard';
import Experience from './Experience';
import CodeBackdrop from './CodeBackdrop';
import ProximityText from './ProximityText';
import aboutMeSource from './AboutMe.tsx?raw';
// import StoryBook, { type StoryChapter } from './StoryBook';

/*
const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'roots',
    badge: '01 / Origin',
    title: 'Tinkering & Competitive Roots',
    content: [
      'Growing up in Dehradun, my curiosity always leaned toward two things: understanding how systems work under the hood and figuring out how to outthink an opponent. Whether I was breaking down mechanics in tactical PC games or obsessing over strategy in competitive chess, I’ve always loved the intersection of quick execution and long-term planning.',
      'That mindset naturally pulled me toward technology—not just as a user, but as someone who wanted to build the board, set the rules, and see what happens when real people play.'
    ]
  },
  {
    id: 'craft',
    badge: '02 / Foundation',
    title: 'Learning the Craft',
    content: [
      'My path into tech started with a Bachelor of Science, followed by a Master of Computer Applications (MCA) from Uttaranchal University. Early internships at places like RITES Ltd. got my hands dirty with backend systems, databases, and server-side architecture.',
      "I quickly realized that code wasn't just about making a compiler happy—it was the fastest way to turn a rough business idea into something tangible that real customers could click, test, and pay for."
    ]
  },
  {
    id: 'engineering',
    badge: '03 / Scale',
    title: 'Engineering at Scale',
    content: [
      'After graduating, I jumped into professional software engineering—first at smartData Enterprises in Dehradun, and later in Chandigarh as a Senior Software Engineer at TestingXperts. Working across enterprise systems—modernizing remittance platforms, building internal browser tools, and architecting AI-driven reporting engines—gave me a grounded, end-to-end view of how reliable software gets shipped.',
      'I’ve spent plenty of time in the weeds with .NET, React, Angular, SQL, and AI workflows. Having that deep engineering foundation gives my clients a massive advantage: I know what’s actually feasible, how to avoid expensive technical debt, and how to take an idea from a napkin sketch to production without bloated timelines.'
    ]
  },
  {
    id: 'product',
    badge: '04 / Philosophy',
    title: 'An Engineer Growing Into Product',
    content: [
      'While engineering is my profession, Product Management is what I genuinely love — and the direction I am actively moving toward. Building my own side projects taught me a hard lesson that pure coding never does: building the thing is the easy part; building the right thing is what makes money.',
      "Most developers will blindly build whatever spec sheet you hand them. I don't. In my off-hours, I work with founders and clients to pressure-test their ideas first—stripping away the fluff, identifying the core user problem, and shipping lean, high-impact web apps fast. When I'm not building for clients, I write about what I learn and post the odd video on YouTube."
    ]
  },
  {
    id: 'today',
    badge: '05 / Present',
    title: '…and that brings us to today!',
    content: [
      'These days, I bridge the gap between product strategy and full-stack execution. Whether you have a rough idea that needs an MVP, an existing product that feels clunky, or a business process crying out for a custom web app, I can help you scope it, design it, and build it.'
    ]
  }
];
*/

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

        {/* The Long Version — Interactive Flip Book
      <section className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 md:px-16 pt-8 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 sm:mb-16 border-t border-[var(--line)] pt-16 sm:pt-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.35em] text-[var(--sc-ink-soft)] font-bold mb-4">
              <span className="w-10 h-[1px] bg-[var(--line)]" />
              The Long Version
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[var(--sc-ink)] tracking-tight">
              Turn the pages.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] max-w-xs sm:text-right font-light">
            Click a page, swipe horizontally, or use the controls below to read chapter by chapter.
          </p>
        </motion.div>

        <StoryBook chapters={STORY_CHAPTERS} />
      </section>
      */}
    </div>
  );
}
