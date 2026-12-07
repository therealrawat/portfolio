import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

interface ExperienceItem {
  company: string;
  role: string;
  employmentType: string;
  location: string;
  period: string;
  year: string;
  isCurrent?: boolean;
  bullets: string[];
  moreBullets?: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: 'TestingXperts',
    role: 'Senior Software Engineer',
    employmentType: 'Full-time · Current',
    location: 'Chandigarh, IN',
    period: '2024 — Present',
    year: '2026',
    isCurrent: true,
    bullets: [
      'Driving end-to-end delivery of client-facing projects while building AI-powered internal products that shape organizational capability.',
      'Architected resilient, high-throughput microservices and integrated AI agent workflows for enterprise clients including Intermex, S&S Activewear, and Premium Health US, eliminating manual operational friction.',
    ],
    moreBullets: [
      'Spearheaded client demonstrations, technical discovery sessions, and PRD definitions with multinational stakeholders to align architectural roadmaps with business milestones.',
      'Built internal AI orchestration tooling that automated repetitive operational processes and accelerated cross-functional developer delivery cycles.',
      'Optimized data retrieval pathways and microservice query latencies across distributed environments, ensuring fault-tolerant production rollouts.',
    ],
  },
  {
    company: 'Freelance & Independent Builds',
    role: 'Full-Stack & AI Engineer',
    employmentType: 'Part-time · Ongoing',
    location: 'Remote',
    period: '2024 — Ongoing',
    year: '2025',
    bullets: [
      'Partnering part-time with founders and early-stage teams to scope crisp PRDs, design clean product interfaces, and ship full-stack web applications in React, Next.js, and TypeScript.',
      'Designing custom AI workflows, stateless LLM integrations, and resilient backend APIs (.NET Core, FastAPI, Node.js, PostgreSQL) from technical discovery to production launch.',
    ],
    moreBullets: [
      'Delivering end-to-end MVPs, internal automation tools, and high-throughput web platforms tailored around measurable client business goals.',
      'Managing rapid iteration cycles, architecture handoffs, and responsive UI polish directly alongside client stakeholders.',
    ],
  },
  {
    company: 'smartData Enterprises',
    role: 'Associate Software Engineer',
    employmentType: 'Full-time',
    location: 'Dehradun, IN',
    period: '2023 — 2024',
    year: '2023',
    bullets: [
      'Delivered high-performance backend modules for Electronic Health Record (EHR) systems, ensuring strict HIPAA compliance, scalability, and sub-100ms API response times.',
      'Refined distributed system architecture for real-time medical data processing and automated data validation pipelines across microservices.',
    ],
    moreBullets: [
      'Designed and consumed RESTful APIs with .NET Core, Entity Framework, and SQL Server, collaborating closely with cross-functional product and QA teams.',
      'Reduced complex medical query latency by 35% through query optimization, indexing strategies, and database connection pooling.',
      'Implemented role-based access control (RBAC) and audit logging for sensitive healthcare data records.',
    ],
  },
  {
    company: 'RITES Ltd',
    role: 'Engineering Intern',
    employmentType: 'Internship',
    location: 'Gurugram, IN / Remote',
    period: '2022 — 2023',
    year: '2022',
    bullets: [
      'Developed technical documentation and gained hands-on experience in professional software life cycles, relational database modeling, and institutional systems.',
      'Assisted in designing relational database schemas and optimizing SQL queries for government transportation and infrastructure tracking workflows.',
    ],
    moreBullets: [
      'Implemented prototype modules in .NET and Razor Pages while adhering to strict government governance and quality assurance standards.',
      'Collaborated with senior engineers on requirement traceability matrices and integration testing for public sector transport workflows.',
    ],
  },
];

function RollingYear({
  year,
  direction,
  reducedMotion,
}: {
  year: string;
  direction: number;
  reducedMotion: boolean;
}) {
  const digits = year.split('');

  return (
    <div
      className="inline-flex items-baseline text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tighter leading-none text-[var(--sc-ink)] tabular-nums select-none"
      aria-label={`Active timeline year ${year}`}
    >
      {digits.map((digit, idx) => (
        <span
          key={idx}
          className="relative inline-flex justify-center overflow-hidden h-[1.05em] w-[0.64em]"
        >
          {reducedMotion ? (
            <span className="inline-flex items-center justify-center h-full">{digit}</span>
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${idx}-${digit}`}
                initial={{
                  y: direction >= 0 ? '70%' : '-70%',
                  opacity: 0,
                  filter: 'blur(4px)',
                }}
                animate={{
                  y: '0%',
                  opacity: 1,
                  filter: 'blur(0px)',
                }}
                exit={{
                  y: direction >= 0 ? '-70%' : '70%',
                  opacity: 0,
                  filter: 'blur(4px)',
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex items-center justify-center h-full"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      ))}
    </div>
  );
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDirection, setScrollDirection] = useState(1);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 55%', 'end 65%'],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Track which milestone is closest to the viewport focus line (~40% down)
  useEffect(() => {
    let raf = 0;

    const updateActiveMilestone = () => {
      raf = 0;
      const focusY = window.innerHeight * 0.4;
      let bestIdx = 0;
      let bestDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Distance from focusY to the item's vertical span (0 if focusY is inside the item)
        const dist =
          focusY < rect.top
            ? rect.top - focusY
            : focusY > rect.bottom
              ? focusY - rect.bottom
              : 0;
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => {
        if (prev !== bestIdx) {
          setScrollDirection(bestIdx > prev ? 1 : -1);
        }
        return bestIdx;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveMilestone);
    };

    updateActiveMilestone();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const toggleExpand = (index: number) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const activeExperience = experiences[activeIndex] ?? experiences[0];

  return (
    <section
      id="experience"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-16 bg-[var(--sc-canvas)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column: Heading + Rolling Year */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold text-[var(--sc-ink-soft)] block mb-5">
              Career &amp; Experience
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[0.98] mb-8 sm:mb-10">
              <span className="block text-[var(--sc-ink)]">Along</span>
              <span className="block text-[var(--sc-ink-soft)] font-medium">the way.</span>
            </h2>

            <div className="space-y-3">
              <RollingYear
                year={activeExperience.year}
                direction={scrollDirection}
                reducedMotion={prefersReducedMotion}
              />

              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-normal">
                A continuous progression &middot;{' '}
                <span className="text-[var(--sc-ink)] font-medium">
                  {activeExperience.period}
                </span>
              </p>
            </div>
          </div>

          {/* Right Scrollable Timeline Column */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* Base Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] sm:left-[9px] top-3 bottom-12 w-[2px] bg-[var(--line)]"
            />

            {/* Animated Accent Progress Rail */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className="absolute left-[7px] sm:left-[9px] top-3 bottom-12 w-[2px] origin-top bg-[var(--sc-ink)]"
                style={{ scaleY: lineProgress }}
              />
            )}

            <div className="space-y-16 sm:space-y-24">
              {experiences.map((exp, index) => {
                const isExpanded = !!expanded[index];
                const isReached = index <= activeIndex;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={exp.company}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className={`relative transition-opacity duration-500 ${isActive
                        ? 'opacity-100'
                        : 'lg:opacity-55 lg:hover:opacity-90 opacity-100'
                      }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-12 top-1.5 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-all duration-300 ${isActive
                          ? 'bg-[var(--sc-ink)] scale-110'
                          : isReached
                            ? 'bg-[var(--sc-ink)]/80'
                            : 'bg-[var(--sc-surface)] border-2 border-[var(--line)]'
                        }`}
                    >
                      {!isReached && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--sc-ink-soft)]/50" />
                      )}
                    </span>

                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3">
                      <span className="font-semibold text-[var(--sc-ink)]">
                        {exp.period}
                      </span>
                      <span className="text-[var(--sc-ink-soft)]">
                        {exp.employmentType}
                      </span>
                      <span className="text-[var(--sc-ink-soft)]/80">
                        {exp.location}
                      </span>
                    </div>

                    {/* Company Title */}
                    <h3 className="text-2xl sm:text-3xl md:text-[2.1rem] font-bold text-[var(--sc-ink)] tracking-tight leading-tight">
                      {exp.company}
                    </h3>

                    {/* Role Subtitle */}
                    <p className="text-sm sm:text-base font-semibold text-[var(--sc-ink)]/90 mt-1.5 mb-5">
                      {exp.role}
                    </p>

                    {/* Description Bullets */}
                    <div className="space-y-3.5 max-w-xl">
                      {exp.bullets.map((bullet, bIdx) => (
                        <p
                          key={bIdx}
                          className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] leading-relaxed font-normal"
                        >
                          {bullet}
                        </p>
                      ))}

                      <AnimatePresence initial={false}>
                        {isExpanded && exp.moreBullets && (
                          <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                            }
                            className="overflow-hidden space-y-3.5"
                          >
                            {exp.moreBullets.map((bullet, bIdx) => (
                              <p
                                key={`more-${bIdx}`}
                                className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] leading-relaxed font-normal"
                              >
                                {bullet}
                              </p>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {exp.moreBullets && exp.moreBullets.length > 0 && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => toggleExpand(index)}
                            className="text-xs sm:text-sm font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer inline-flex items-center gap-1 select-none"
                          >
                            {isExpanded ? 'Hide details' : 'Read more...'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
