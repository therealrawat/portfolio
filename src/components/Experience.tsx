import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';

interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  tag?: string;
  isCurrent?: boolean;
  bullets: string[];
  moreBullets?: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: 'TestingXperts',
    role: 'Senior Software Engineer',
    location: 'Chandigarh, IN',
    period: '2024 - Present',
    tag: 'Current role',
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
    role: 'Full-Stack & AI Engineer (Part-time)',
    location: 'Remote',
    period: 'Ongoing',
    tag: 'Ongoing • Part-time',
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
    location: 'Dehradun, IN',
    period: '2023 - 2024',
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
    location: 'Gurugram, IN / Remote',
    period: '2022 - 2023',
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

export default function Experience() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggleExpand = (index: number) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section id="experience" className="py-28 md:py-32 px-6 md:px-20 bg-[var(--sc-canvas)] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Career Trajectory"
          title="WORK EXPERIENCE."
          className="mb-14 md:mb-18"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-36 self-start space-y-3">
            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[var(--sc-ink)] block">
              2022 — Present
            </span>
            <p className="text-sm text-[var(--sc-ink-soft)] leading-relaxed max-w-xs">
              4+ years architecting distributed microservices, AI workflows, and part-time freelance client builds.
            </p>
          </div>

          {/* Right Timeline Column */}
          <div className="lg:col-span-8">
            <div className="space-y-0">
              {experiences.map((exp, index) => {
                const isExpanded = !!expanded[index];
                return (
                  <div key={exp.company} className="flex gap-6 sm:gap-8 lg:gap-10 group">
                    {/* Timeline Node & Dashed Line */}
                    <div className="flex flex-col items-center shrink-0">
                      {/* Active Current Node vs Concentric Milestone Node */}
                      {exp.isCurrent ? (
                        <div className="w-[22px] h-[22px] rounded-full bg-[var(--sc-ink)] flex items-center justify-center shrink-0 mt-1.5 shadow-[0_0_0_4px_rgba(var(--sc-ink-rgb),0.1)] transition-transform duration-300 group-hover:scale-110" />
                      ) : (
                        <div className="w-[22px] h-[22px] rounded-full border-2 border-[var(--sc-ink)]/80 bg-[var(--sc-canvas)] flex items-center justify-center shrink-0 mt-1.5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[var(--sc-ink)]">
                          <div className="w-2.5 h-2.5 rounded-full bg-[var(--sc-ink)]" />
                        </div>
                      )}
                      {/* Vertical Dashed Line */}
                      <div className="w-0 flex-1 border-l border-dashed border-[var(--line)] my-2.5" />
                    </div>

                    {/* Content */}
                    <div className="pb-16 sm:pb-20 flex-1 pt-0.5">
                      {exp.tag && (
                        <span className="inline-block mb-3 px-2.5 py-1 rounded-md bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-[11px] font-semibold tracking-wide">
                          {exp.tag}
                        </span>
                      )}

                      <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--sc-ink)] tracking-tight">
                        {exp.company}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] mt-2 mb-6 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <strong className="text-[var(--sc-ink)] font-semibold">{exp.role}</strong>
                        <span className="text-[var(--line)] select-none">•</span>
                        <span>{exp.location}</span>
                        <span className="text-[var(--line)] select-none">•</span>
                        <span>{exp.period}</span>
                      </p>

                      <div className="space-y-4">
                        {exp.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-3">
                            <span className="text-[var(--sc-ink-soft)] select-none mt-1 leading-none text-base">•</span>
                            <p className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] leading-relaxed font-light">
                              {bullet}
                            </p>
                          </div>
                        ))}

                        {/* Expandable Bullets */}
                        <AnimatePresence initial={false}>
                          {isExpanded && exp.moreBullets && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden space-y-4"
                            >
                              {exp.moreBullets.map((bullet, bIdx) => (
                                <div key={`more-${bIdx}`} className="flex items-start gap-3">
                                  <span className="text-[var(--sc-ink-soft)] select-none mt-1 leading-none text-base">•</span>
                                  <p className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] leading-relaxed font-light">
                                    {bullet}
                                  </p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Read more... / Hide Toggle */}
                        {exp.moreBullets && exp.moreBullets.length > 0 && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => toggleExpand(index)}
                              className="text-xs sm:text-sm text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer inline-flex items-center gap-1 font-normal select-none"
                            >
                              {isExpanded ? 'Hide' : 'Read more...'}
                            </button>
                          </div>
                        )}
                      </div>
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
