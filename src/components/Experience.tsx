import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProximityText from './ProximityText';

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
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reachedIndex, setReachedIndex] = useState(0);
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

  // Synchronize the 1px vertical progress line, solid/hollow dot states, and left rolling year
  useEffect(() => {
    let raf = 0;
    let currentPx = 0;
    let initialized = false;

    const measureAndRender = () => {
      raf = 0;
      const trackEl = trackRef.current;
      const lineEl = progressLineRef.current;
      if (!trackEl || !lineEl) return;

      const trackRect = trackEl.getBoundingClientRect();
      if (trackRect.bottom < -120 || trackRect.top > window.innerHeight + 120) {
        return;
      }
      const focusY = window.innerHeight * 0.48;
      const targetPx = Math.min(
        trackRect.height,
        Math.max(0, focusY - trackRect.top)
      );

      if (!initialized || prefersReducedMotion) {
        currentPx = targetPx;
        initialized = true;
      } else {
        const diff = targetPx - currentPx;
        currentPx = Math.abs(diff) < 0.4 ? targetPx : currentPx + diff * 0.28;
      }

      lineEl.style.height = `${currentPx.toFixed(2)}px`;

      let lastReached = -1;
      dotRefs.current.forEach((dotEl, idx) => {
        if (!dotEl) return;
        const dotRect = dotEl.getBoundingClientRect();
        const dotCenterInTrack = dotRect.top + dotRect.height / 2 - trackRect.top;
        if (currentPx >= dotCenterInTrack - 0.5) {
          lastReached = idx;
        }
      });

      setReachedIndex(lastReached);
      const nextActive = Math.max(0, lastReached);
      setActiveIndex((prev) => {
        if (prev !== nextActive) {
          setScrollDirection(nextActive > prev ? 1 : -1);
        }
        return nextActive;
      });

      if (!prefersReducedMotion && Math.abs(targetPx - currentPx) >= 0.4) {
        raf = requestAnimationFrame(measureAndRender);
      }
    };

    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(measureAndRender);
    };

    measureAndRender();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && timelineRef.current
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (resizeObserver && timelineRef.current) {
      resizeObserver.observe(timelineRef.current);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, [prefersReducedMotion]);

  const toggleExpand = (index: number) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const activeExperience = experiences[activeIndex] ?? experiences[0];

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-28 md:py-36 px-6 md:px-12 lg:px-16 bg-[var(--sc-canvas)] transition-colors duration-300 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column: Heading + Rolling Year */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold text-[var(--sc-ink-soft)] block mb-5">
              <ProximityText label="Career & Experience" variant="label" containerRef={sectionRef} />
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[0.98] mb-8 sm:mb-10">
              <span className="block text-[var(--sc-ink)]">
                <ProximityText label="Along" variant="heading" containerRef={sectionRef} />
              </span>
              <span className="block text-[var(--sc-ink-soft)] font-medium">
                <ProximityText label="the way." variant="heading" containerRef={sectionRef} />
              </span>
            </h2>

            <div className="space-y-3">
              <RollingYear
                year={activeExperience.year}
                direction={scrollDirection}
                reducedMotion={prefersReducedMotion}
              />

              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-normal">
                <ProximityText label="A continuous progression · " variant="body" containerRef={sectionRef} />
                <span className="text-[var(--sc-ink)] font-medium">
                  <ProximityText label={activeExperience.period} variant="label" containerRef={sectionRef} />
                </span>
              </p>
            </div>
          </div>

          {/* Right Scrollable Timeline Column */}
          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* Base 1px Vertical Track & Exact-Height Progress Fill */}
            <div
              ref={trackRef}
              aria-hidden="true"
              className="absolute left-[4px] top-0 bottom-0 w-[1px] bg-[var(--line)] overflow-hidden"
            >
              <div
                ref={progressLineRef}
                className="w-full bg-[var(--sc-ink)]"
                style={{ height: '0px' }}
              />
            </div>

            <div className="space-y-16 sm:space-y-24">
              {experiences.map((exp, index) => {
                const isExpanded = !!expanded[index];
                const isReached = index <= reachedIndex;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={exp.company}
                    className={`relative transition-opacity duration-500 ${isActive
                      ? 'opacity-100'
                      : 'lg:opacity-55 lg:hover:opacity-90 opacity-100'
                      }`}
                  >
                    {/* Timeline Node Dot: solid when reached, hollow ring when unreached */}
                    <span
                      ref={(el) => {
                        dotRefs.current[index] = el;
                      }}
                      aria-hidden="true"
                      className={`absolute -left-8 sm:-left-12 top-2 w-[9px] h-[9px] rounded-full transition-colors duration-200 ${isReached
                        ? 'bg-[var(--sc-ink)]'
                        : 'bg-[var(--sc-canvas)] border border-[var(--sc-ink-soft)]/60'
                        }`}
                    />

                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-3">
                      <span className="font-semibold text-[var(--sc-ink)]">
                        <ProximityText label={exp.period} variant="label" containerRef={sectionRef} />
                      </span>
                      <span className="text-[var(--sc-ink-soft)]">
                        <ProximityText label={exp.employmentType} variant="label" containerRef={sectionRef} />
                      </span>
                      <span className="text-[var(--sc-ink-soft)]/80">
                        <ProximityText label={exp.location} variant="label" containerRef={sectionRef} />
                      </span>
                    </div>

                    {/* Company Title */}
                    <h3 className="text-2xl sm:text-3xl md:text-[2.1rem] font-bold text-[var(--sc-ink)] tracking-tight leading-tight">
                      <ProximityText label={exp.company} variant="heading" containerRef={sectionRef} />
                    </h3>

                    {/* Role Subtitle */}
                    <p className="text-sm sm:text-base font-semibold text-[var(--sc-ink)]/90 mt-1.5 mb-5">
                      <ProximityText label={exp.role} variant="subheading" containerRef={sectionRef} />
                    </p>

                    {/* Description Bullets */}
                    <div className="space-y-3.5 max-w-xl">
                      {exp.bullets.map((bullet, bIdx) => (
                        <p
                          key={bIdx}
                          className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] leading-relaxed font-normal"
                        >
                          <ProximityText label={bullet} variant="body" containerRef={sectionRef} />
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
                                <ProximityText label={bullet} variant="body" containerRef={sectionRef} />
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
                            <ProximityText
                              label={isExpanded ? 'Hide details' : 'Read more...'}
                              variant="label"
                              containerRef={sectionRef}
                            />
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
