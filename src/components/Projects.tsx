import { useRef, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { navigateTo } from '../utils/navigation';
import SectionHeading from './SectionHeading';
import ProximityText from './ProximityText';

interface Project {
  title: string;
  subtitle: string;
  liveUrl: string;
  images: [string, string, string]; // [backLeft, frontCenter, backRight]
}

const projects: Project[] = [
  {
    title: 'Immoral Combat',
    subtitle: '3D WebGL Arcade Fighter',
    liveUrl: 'https://immoral-combat.netlify.app/',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ic1.png',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    title: 'SyncScripts',
    subtitle: 'AI Meeting Intelligence',
    liveUrl: 'https://syncscripts.netlify.app/',
    images: [
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss1.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss3.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss2.png',
    ],
  },
  {
    title: 'EchoMap',
    subtitle: 'Diagnostic Speech AI',
    liveUrl: 'https://echo-map.netlify.app/',
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    title: '4Her Health',
    subtitle: 'Predictive Wellness Platform',
    liveUrl: 'https://the4her.netlify.app/',
    images: [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=800&auto=format&fit=crop',
    ],
  },
];

  function ProjectFolderCard({
    project,
    index,
    sectionRef,
  }: {
    project: Project;
    index: number;
    sectionRef: RefObject<HTMLElement | null>;
  }) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: index * 0.08 }}
      >
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group block focus:outline-none"
        >
          {/* Folder Stage with top headroom for pop-out documents */}
          <div className="relative pt-12">
            {/* Back Folder Shell */}
            <div className="relative h-44 sm:h-46">
              {/* Back Top-Left Tab */}
              <div className="absolute -top-3.5 left-0 w-[38%] h-5 rounded-t-xl bg-[var(--surface-strong)] shadow-sm transition-colors duration-300" />

              {/* Back Main Plate */}
              <div className="absolute inset-0 rounded-2xl rounded-tl-none bg-[var(--surface-strong)] shadow-[0_8px_20px_-8px_rgba(var(--sc-ink-rgb),0.1)] dark:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] transition-colors duration-300" />

              {/* Peeking Inner Documents / Preview Sheets */}
              {/* Sheet 1 (Back-Left Document Card) */}
              <div className="absolute left-3 right-12 top-2 h-32 rounded-xl bg-[var(--sc-canvas)] border border-[var(--line)] shadow-sm p-3 transition-all duration-300 ease-out translate-y-2 -rotate-2 group-hover:-translate-y-8 group-hover:-translate-x-2 group-hover:-rotate-6 z-[5]">
                <div className="text-[10px] font-medium text-[var(--sc-ink-soft)] truncate">
                  <ProximityText label="Details & live" variant="label" containerRef={sectionRef} />
                </div>
                <div className="mt-2 space-y-1.5 opacity-60">
                  <div className="h-1.5 w-3/4 rounded-full bg-[var(--line)]" />
                  <div className="h-1.5 w-1/2 rounded-full bg-[var(--line)]" />
                </div>
              </div>

              {/* Sheet 2 (Right Accent / Preview Card) */}
              <div className="absolute left-10 right-3 top-1 h-34 rounded-xl overflow-hidden bg-[var(--sc-accent)] border border-[var(--line)] shadow-md transition-all duration-300 ease-out translate-y-2.5 rotate-2 group-hover:-translate-y-11 group-hover:translate-x-2 group-hover:rotate-3 group-hover:shadow-xl z-[8]">
                <img
                  src={project.images[1]}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Sheet 3 (Foreground Mini Document Card) */}
              <div className="absolute left-5 right-7 top-4 h-28 rounded-xl bg-[var(--sc-canvas)] border border-[var(--line)] shadow-sm p-3 transition-all duration-300 ease-out translate-y-3 group-hover:-translate-y-5 group-hover:-rotate-2 z-[12]">
                <div className="text-[10px] font-semibold text-[var(--sc-ink)] truncate">
                  <ProximityText label={project.title} variant="label" containerRef={sectionRef} />
                </div>
                <p className="mt-1 text-[10px] text-[var(--sc-ink-soft)] truncate">
                  <ProximityText label={project.subtitle} variant="body" containerRef={sectionRef} />
                </p>
              </div>

              {/* Front Folder Flap / Pocket (Frosted Glassmorphism) */}
              <div className="absolute inset-x-0 bottom-0 top-5 z-20 origin-bottom transition-all duration-300 ease-out group-hover:[transform:perspective(900px)_rotateX(-14deg)_translateY(2px)]">
                {/* Front Pocket Top-Left Tab */}
                <div className="absolute -top-3.5 left-0 w-[34%] h-4 rounded-t-lg bg-[var(--sc-surface)]/70 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

                {/* Front Pocket Body */}
                <div
                  className="h-full w-full rounded-2xl rounded-tl-none bg-gradient-to-b from-[var(--sc-surface)]/75 via-[var(--sc-surface)]/65 to-[var(--surface-strong)]/85 backdrop-blur-xl p-5 flex items-end justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_28px_-12px_rgba(var(--sc-ink-rgb),0.16)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_28px_-12px_rgba(0,0,0,0.5)] group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_22px_40px_-12px_rgba(var(--sc-ink-rgb),0.22)] dark:group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_22px_40px_-12px_rgba(0,0,0,0.65)] transition-all duration-300"
                >
                  <h3 className="text-base sm:text-lg font-bold text-[var(--sc-ink)] tracking-tight leading-snug">
                    <ProximityText label={project.title} variant="subheading" containerRef={sectionRef} />
                  </h3>

                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Metadata Row Below Folder */}
          <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5 text-xs">
            <span className="text-[var(--sc-ink-soft)] truncate">
              <ProximityText label={project.subtitle} variant="body" containerRef={sectionRef} />
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--sc-ink)] shrink-0">
              <ProximityText label="View project" variant="label" containerRef={sectionRef} />
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </a>
      </motion.div>
    );
  }

  export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);

    return (
        <section
          ref={sectionRef}
          id="projects"
          className="py-28 md:py-32 px-6 md:px-20 relative bg-[var(--sc-canvas)] transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <SectionHeading
              eyebrow="Selected Work"
              title="FEATURED PROJECTS."
              description="Independent projects and engineering work. Open a folder to explore a project or case study."
              descriptionClassName="mt-4 text-sm sm:text-[15px] text-[var(--sc-ink-soft)] max-w-md leading-relaxed font-normal"
              className="mb-12"
              rightSlot={
                <button
                  type="button"
                  onClick={() => navigateTo('projects')}
                  className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer"
                >
                  <ProximityText label="More Projects" variant="label" containerRef={sectionRef} />
                  <span className="w-6 h-6 rounded-md border border-[var(--line)] bg-[var(--sc-surface)] group-hover:border-[var(--sc-ink)]/40 group-hover:bg-[var(--surface-strong)] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--sc-ink)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              }
            />

            {/* 4-Folder Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {projects.map((project, index) => (
            <ProjectFolderCard key={project.title} project={project} index={index} sectionRef={sectionRef} />
              ))}
            </div>
          </div>
        </section>
        );
}
