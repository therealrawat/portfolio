import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  Github,
  FileText,
  Plus,
  Minus,
} from 'lucide-react';
import ProjectImageStack from './reactbits/ProjectImageStack';
import { navigateTo } from '../utils/navigation';

interface DetailedProject {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  highlightMetric: string;
  pmPhilosophy: string;
  engineeringArch: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  prdUrl?: string;
  images: [string, string, string];
}

const detailedProjects: DetailedProject[] = [
  {
    id: 'syncscripts',
    title: 'SyncScripts',
    category: 'AI Workspace • Zero-Retention',
    subtitle: 'Zero-Retention AI Meeting Intelligence',
    highlightMetric: '75% Faster Post-Call Synthesis',
    pmPhilosophy:
      'Solved Meeting Debt and post-call information overload. Rather than forcing teams into 30-minute recap sessions, SyncScripts automatically extracts structured decisions, blocker registries, and assigned action items.',
    engineeringArch:
      'Stateless, ephemeral client-side pipeline built with React and TypeScript. Integrates Gemini 1.5 Flash for high-throughput context processing with strict zero data-retention guarantees.',
    techStack: ['Gemini 1.5 Flash', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify Edge'],
    liveUrl: 'https://syncscripts.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    prdUrl: 'https://drive.google.com/file/d/1xxIGKOABNoZG3CJZFtJGcnBue6ZnAqBX/view?usp=drive_link',
    images: [
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss1.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss3.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss2.png',
    ],
  },
  {
    id: 'immoral-combat',
    title: 'Immoral Combat',
    category: 'Interactive 3D • WebGL',
    subtitle: '3D WebGL Stress-Relief Arcade Fighter',
    highlightMetric: '60 FPS Real-Time Physics & WebGL Combat',
    pmPhilosophy:
      'Engineered as an arcade-style, stress-relief fighting game offering visceral micro-sessions. Features Mortal Kombat-inspired metallic life meters, spiked timers, comical dialogue bubbles, dynamic fighter avatars, and instant K.O. physics.',
    engineeringArch:
      'Built with Three.js, GSAP, and TypeScript. Features procedural 3D fighter animation blending, real-time head-tracked speech bubbles, screen-space damage vignettes, audio synthesis, and optimized canvas rendering running at fluid 60 FPS.',
    techStack: ['Three.js', 'GSAP', 'WebGL', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://immoral-combat.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ic1.png',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'agent-orchestrator',
    title: 'AI Agent Orchestrator',
    category: 'Automation • Multi-Agent',
    subtitle: 'Autonomous Operational Incident Platform',
    highlightMetric: 'Recovers 40% of Sprint Capacity',
    pmPhilosophy:
      'Engineers routinely sacrifice up to 40% of sprint capacity managing manual operational firefighting and ticket runs. This platform automates repetitive triage so developers can focus on core architecture.',
    engineeringArch:
      'Coordinated multi-agent architecture hosted on Google Cloud. Executes deterministic runbooks, verifies incident resolution through schema validation, and routes escalation telemetry with automated auditing.',
    techStack: ['Google Cloud', 'Gemini AI', 'TypeScript', 'Node.js', 'Docker', 'PostgreSQL'],
    liveUrl: 'https://syncscripts.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'echomap',
    title: 'EchoMap',
    category: 'Acoustic AI • Web Audio',
    subtitle: 'Diagnostic AI Speech & Spectrogram Engine',
    highlightMetric: 'Sub-50ms Real-Time Acoustic Feedback',
    pmPhilosophy:
      'Replaces subjective language pronunciation grading with deterministic visual feedback. Acoustic anomaly analysis gives language learners immediate visual cues on phonetic nuances.',
    engineeringArch:
      'Real-time Web Audio API signal processing pipeline coupled with spectrogram frequency mapping. Analyzes acoustic wave nodes and highlights accent deviations with low latency.',
    techStack: ['Web Audio API', 'React', 'TypeScript', 'Canvas 2D', 'Tailwind CSS'],
    liveUrl: 'https://echo-map.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    prdUrl: 'https://drive.google.com/file/d/1qgzbImMw64QSZPnS2o3smqBu3XvGHzpH/view?usp=drive_link',
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '4her',
    title: '4Her Health',
    category: 'Privacy-First • HealthTech',
    subtitle: 'Predictive Wellness with Zero-Tracking Dignity',
    highlightMetric: '100% Client-Side Private Encryption',
    pmPhilosophy:
      'Sensitive biological data should never sit in centralized corporate databases. Engineered predictive wellness tools that prioritize individual data privacy without sacrificing algorithmic accuracy.',
    engineeringArch:
      'Fully client-side forecasting engine leveraging IndexedDB and the Web Cryptography API. Runs cyclical predictive algorithms directly in the browser with zero external server storage.',
    techStack: ['React', 'TypeScript', 'IndexedDB', 'Web Crypto API', 'Tailwind CSS'],
    liveUrl: 'https://the4her.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    prdUrl: 'https://drive.google.com/file/d/129ssK2BYRBFnUTGMo6yYc9sb5awPVW-s/view?usp=drive_link',
    images: [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'pulsecheck',
    title: 'PulseCheck AI',
    category: 'B2B Telemetry • SaaS',
    subtitle: 'Predictive Churn Telemetry & Revenue Safeguard',
    highlightMetric: 'Identifies Churn 30 Days in Advance',
    pmPhilosophy:
      'B2B SaaS teams lack proactive visibility into account decay. PulseCheck maps continuous usage telemetry and feedback sentiment directly into revenue retention alerts.',
    engineeringArch:
      'Real-time telemetry ingestion pipeline with Recharts dynamic visualization layer. Formats inference outputs into structured risk indices with automated webhook notifications.',
    techStack: ['Recharts', 'Gemini AI', 'React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://the4her.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop',
    ],
  },
];

const serviceLines = [
  {
    title: 'Product & web applications',
    description:
      'End-to-end design and full-stack delivery for founders and businesses—from scoping PRDs and UX flows to fast, responsive React, Next.js, and TypeScript web applications.',
  },
  {
    title: 'AI workflows & agent systems',
    description:
      'Custom LLM pipelines, RAG tooling, and multi-agent automations built on Gemini and OpenAI to eliminate manual operational debt and accelerate team delivery.',
  },
  {
    title: 'Backend & microservice architecture',
    description:
      'High-throughput APIs and resilient distributed systems (.NET Core, FastAPI, Node.js, PostgreSQL, SQL Server) engineered for reliability, sub-100ms latency, and scale.',
  },
];

const projectQuestions = [
  {
    q: 'Are you open to both freelance and full-time roles?',
    a: 'Yes. I partner with founders and companies on focused freelance product builds and AI integrations, and I am also open to full-time Senior Software Engineer or Product-Minded Engineering roles.',
  },
  {
    q: 'How do you approach a new client project?',
    a: 'Every build starts with technical discovery and a crisp PRD so scope, architecture, and success metrics are aligned before writing production code.',
  },
  {
    q: 'What core stack and cloud tools do you work with?',
    a: 'Frontend in React, TypeScript, Next.js, Angular, and Tailwind; backends in .NET Core, FastAPI, Node.js, SQL Server, and PostgreSQL; plus Gemini, OpenAI, Docker, and Google Cloud.',
  },
  {
    q: 'How fast can we get started?',
    a: 'Reach out via email or LinkedIn—I respond promptly to set up a short discovery call, align on deliverables or role fit, and outline milestones.',
  },
];

export default function ProjectsPage() {
  const [selectedDemoId, setSelectedDemoId] = useState<string>(detailedProjects[1].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [featuredImgIdx, setFeaturedImgIdx] = useState<number>(1);
  const [isPreviewHovered, setIsPreviewHovered] = useState<boolean>(false);

  const featuredProject = detailedProjects[0];
  const activeDemo =
    detailedProjects.find((p) => p.id === selectedDemoId) || detailedProjects[1];

  // Cycle SyncScripts preview screenshots cleanly while hovering the showcase frame
  useEffect(() => {
    if (!isPreviewHovered) return;
    const interval = window.setInterval(() => {
      setFeaturedImgIdx((prev) => (prev + 1) % featuredProject.images.length);
    }, 1600);
    return () => window.clearInterval(interval);
  }, [isPreviewHovered, featuredProject.images.length]);

  const handlePreviewMouseEnter = () => {
    setFeaturedImgIdx((prev) => (prev + 1) % featuredProject.images.length);
    setIsPreviewHovered(true);
  };

  const handlePreviewMouseLeave = () => {
    setIsPreviewHovered(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-ink)] relative pt-28 pb-20 px-6 md:px-16 overflow-x-clip transition-colors duration-300">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 sm:mb-14"
        >
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to portfolio</span>
          </button>
        </motion.div>

        {/* ─── 1. Hero Section ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 sm:mb-24"
        >
          <h1 className="text-4xl sm:text-6xl md:text-[64px] font-bold text-[var(--sc-ink)] tracking-tight leading-[1.03]">
            Full-stack &amp; AI
            <br />
            engineer for hire.
          </h1>

          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] max-w-md leading-relaxed font-normal">
              I&apos;m Priyanshu Rawat, a Senior Software Engineer with 4+ years of experience building scalable full-stack products, microservices, and AI workflows. Available for freelance builds and full-time engineering or product roles.
            </p>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="self-start md:self-center group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs sm:text-sm font-semibold hover:opacity-90 shadow-[0_10px_24px_rgba(var(--sc-ink-rgb),0.14)] transition-all shrink-0 cursor-pointer"
            >
              <span>Let&apos;s talk about your project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Horizontal Divider + Section Jump Links */}
          <div className="mt-12 pt-5 border-t border-[var(--line)] flex flex-wrap items-center gap-x-8 gap-y-3">
            {[
              { label: 'Selected work', id: 'selected-work' },
              { label: 'Services', id: 'services' },
              { label: 'Demo collection', id: 'demo-collection' },
              { label: 'Project questions', id: 'project-questions' },
            ].map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => scrollToSection(anchor.id)}
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors cursor-pointer"
              >
                <span>{anchor.label}</span>
                <ArrowDown className="w-3 h-3 transition-transform group-hover:translate-y-0.5" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* ─── 2. Out in the world (Flagship Showcase) ─────────────────────── */}
        <section id="selected-work" className="scroll-mt-24 mb-24 sm:mb-28">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-[var(--sc-ink-soft)] mb-2">
                Production systems. Built with intent.
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sc-ink)] tracking-tight">
                Out in the world.
              </h2>
            </div>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.22em] text-[var(--sc-ink-soft)] font-semibold">
              Selected Project Work
            </span>
          </div>

          {/* Browser-Framed Preview Window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onMouseEnter={handlePreviewMouseEnter}
            onMouseLeave={handlePreviewMouseLeave}
            onClick={() =>
              setFeaturedImgIdx((prev) => (prev + 1) % featuredProject.images.length)
            }
            className="group rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)] overflow-hidden shadow-[0_14px_38px_-14px_rgba(var(--sc-ink-rgb),0.12)] cursor-pointer"
          >
            {/* Minimal Browser Chrome */}
            <div className="px-4 py-2.5 border-b border-[var(--line)] bg-[var(--sc-canvas)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
              </div>
              <span className="text-[11px] text-[var(--sc-ink-soft)] truncate">
                {featuredProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {featuredProject.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Preview screen ${idx + 1} of ${featuredProject.images.length}`}
                    onClick={() => setFeaturedImgIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      featuredImgIdx === idx
                        ? 'w-4 bg-[var(--sc-ink)]'
                        : 'w-1.5 bg-[var(--line)] hover:bg-[var(--sc-ink-soft)]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[var(--surface-strong)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={featuredProject.images[featuredImgIdx]}
                  src={featuredProject.images[featuredImgIdx]}
                  alt={`${featuredProject.title} preview ${featuredImgIdx + 1}`}
                  initial={{ opacity: 0, y: 28, scale: 1.02 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.99 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Flagship Metadata Row */}
          <div className="mt-6 pb-14 border-b border-[var(--line)] flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="max-w-lg">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--sc-ink-soft)] font-semibold block mb-1.5">
                {featuredProject.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--sc-ink)] tracking-tight mb-2">
                {featuredProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                {featuredProject.pmPhilosophy}
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 text-xs shrink-0">
              <span className="text-[var(--sc-ink-soft)]">
                {featuredProject.techStack.slice(0, 3).join(', ')}
              </span>
              <span className="text-[var(--sc-ink-soft)]">
                {featuredProject.highlightMetric}
              </span>
              <div className="mt-1 flex items-center gap-4">
                {featuredProject.prdUrl && (
                  <a
                    href={featuredProject.prdUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Read PRD</span>
                  </a>
                )}
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--sc-ink)] hover:opacity-75 transition-opacity"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 3. Services & Capabilities (Hairline Rows) ──────────────────── */}
        <section id="services" className="scroll-mt-24 mb-24 sm:mb-28">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--sc-ink-soft)] font-semibold block mb-3">
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sc-ink)] tracking-tight leading-[1.1] mb-10 max-w-md">
            Websites, applications
            <br />
            and the systems behind them.
          </h2>

          <div className="border-t border-[var(--line)]">
            {serviceLines.map((service) => (
              <div
                key={service.title}
                className="py-6 border-b border-[var(--line)] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <h3 className="md:col-span-4 text-sm sm:text-[15px] font-semibold text-[var(--sc-ink)]">
                  {service.title}
                </h3>
                <p className="md:col-span-8 text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sc-ink)] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>Discuss what you need built</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* ─── 4. Demo Collection (Interactive Project Switcher) ────────────── */}
        <section id="demo-collection" className="scroll-mt-24 mb-24 sm:mb-28 pt-10 border-t border-[var(--line)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-[var(--sc-ink-soft)] mb-2">
                Explore the full system archive.
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sc-ink)] tracking-tight">
                Find your direction.
              </h2>
            </div>
            <p className="text-xs text-[var(--sc-ink-soft)] max-w-xs sm:text-right">
              Select a build below to inspect its product strategy, engineering stack, and live preview.
            </p>
          </div>

          {/* Interactive Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)] p-4 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="lg:col-span-6 h-56 sm:h-64">
                    <ProjectImageStack images={activeDemo.images} title={activeDemo.title} />
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--sc-ink-soft)] font-semibold">
                        {activeDemo.category}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink)] font-semibold">
                        {activeDemo.highlightMetric}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-[var(--sc-ink)] tracking-tight">
                        {activeDemo.title}
                      </h3>
                      <p className="text-xs text-[var(--sc-ink-soft)] mt-0.5">
                        {activeDemo.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                      {activeDemo.engineeringArch}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {activeDemo.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={activeDemo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <span>Live Prototype</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={activeDemo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5 text-[var(--sc-ink-soft)]" />
                        <span>Source Code</span>
                      </a>

                      {activeDemo.prdUrl && (
                        <a
                          href={activeDemo.prdUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-medium transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-[var(--sc-ink-soft)]" />
                          <span>Read PRD</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Selector Pill Tabs Below Stage */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {detailedProjects.map((project) => {
              const isSelected = project.id === activeDemo.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedDemoId(project.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] border border-[var(--sc-accent)]'
                      : 'bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] border border-[var(--line)] hover:text-[var(--sc-ink)] hover:bg-[var(--surface-strong)]'
                  }`}
                >
                  {project.title}
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── 5. Project Questions (2-Column Expandable Accordion) ─────────── */}
        <section id="project-questions" className="scroll-mt-24 mb-24 sm:mb-28 pt-10 border-t border-[var(--line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sc-ink)] tracking-tight">
                Before I build.
              </h2>
            </div>

            <div className="lg:col-span-8 border-t border-[var(--line)]">
              {projectQuestions.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="border-b border-[var(--line)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-[15px] font-medium text-[var(--sc-ink)] group-hover:opacity-80 transition-opacity">
                        {item.q}
                      </span>
                      <span className="shrink-0 text-[var(--sc-ink-soft)] group-hover:text-[var(--sc-ink)] transition-colors">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed pr-8">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── 6. Centered Editorial Closing CTA ───────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 sm:py-16 text-center flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--sc-ink-soft)] font-semibold mb-3">
            Ready When You Are
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--sc-ink)] tracking-tight leading-[1.06] mb-4">
            Let&apos;s make it
            <br />
            your own.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] max-w-sm leading-relaxed mb-7">
            Whether you&apos;re hiring for a senior engineering role or scoping a custom build, let&apos;s start a conversation.
          </p>

          <a
            href="mailto:priyanshurawat.business@gmail.com"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs sm:text-sm font-semibold hover:opacity-90 shadow-[0_10px_24px_rgba(var(--sc-ink-rgb),0.14)] transition-all"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <span className="mt-4 text-[11px] text-[var(--sc-ink-soft)]">
            priyanshurawat.business@gmail.com
          </span>
        </motion.section>
      </div>
    </div>
  );
}
