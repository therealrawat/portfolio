import { useState, useRef } from 'react';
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
import ProximityText from './ProximityText';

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
  itchUrl?: string;
  images: [string, string, string];
}

const detailedProjects: DetailedProject[] = [
  {
    id: 'syncscripts',
    title: 'SyncScripts',
    category: 'AI Workspace • Zero-Retention',
    subtitle: 'Zero-Retention AI Meeting Intelligence',
    highlightMetric: 'Zero-Retention Transcript Synthesis',
    pmPhilosophy:
      'Solved Meeting Debt and post-call information overload. Rather than forcing teams into 30-minute recap sessions, SyncScripts automatically extracts structured decisions, blocker registries, and assigned action items.',
    engineeringArch:
      'Stateless, ephemeral client-side pipeline built with React and TypeScript. Integrates Gemini 3 Pro for high-throughput context processing with strict zero data-retention guarantees.',
    techStack: ['Gemini 3 Pro', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify Edge'],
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
    id: 'json-to-csharp',
    title: 'JSON to C# Generator',
    category: 'Developer Tools • Client-Side',
    subtitle: 'Instant C# models from any JSON payload',
    highlightMetric: 'Nothing Leaves Your Browser',
    pmPhilosophy:
      'Turning a sample API response into C# models by hand is slow, and small mistakes like a wrong type or a missed optional field only surface later as silent nulls. This tool removes that step, and because API samples often contain real customer data, it processes everything locally with no login and no stored data.',
    engineeringArch:
      'Paste a JSON response and get C# classes or records in real time. Infers Guid, DateTime and decimal types, detects optional fields across array items, and supports System.Text.Json and Newtonsoft. Runs fully client-side with no login and no stored data.',
    techStack: ['React', 'TypeScript', 'Vite', 'Vitest', 'System.Text.Json'],
    liveUrl: 'https://json-to-csharp.netlify.app/',
    githubUrl: 'https://github.com/therealrawat/json-to-csharp',
    images: [
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/prlogo.png',
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/Desktop@1x.png',
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/prlogo.png',
    ],
  },
  {
    id: 'garhwali-dida',
    title: 'Garhwali Dida',
    category: '16-Bit Arcade • HTML5 Canvas',
    subtitle: '5-Game Pahadi Retro Arcade Hub Rooted in Uttarakhand',
    highlightMetric: '5 Playable Games • 60 FPS Canvas & Web Audio',
    pmPhilosophy:
      'Most mobile web games either feel generic or bloat into heavy multi-megabyte downloads. Garhwali Dida pairs a zero-install 100dvh arcade shell with Garhwal-rooted storytelling—Kafal Runner, Bhag Dida, Khet Bacha, Palayan, and Auli Downhill—tied together by shared Kafal coin unlocks and a playable Dida/Dadi mascot toggle.',
    engineeringArch:
      'Decoupled React 18 shell and Vite lazy-loaded GameModule architecture where each game runs its clamped-dt requestAnimationFrame physics loop strictly outside React state on pixel-crisp 2D Canvas, backed by Web Audio API synthesized chiptune SFX, Cloudflare R2 asset preloading, and localStorage progression.',
    techStack: ['React 18', 'TypeScript', 'HTML5 Canvas', 'Web Audio API', 'Tailwind CSS', 'Cloudflare Pages'],
    liveUrl: 'https://garhwali-dida.pages.dev/',
    itchUrl: 'https://priyanshurawat.itch.io/garhwali-dida',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://pub-afda1530811e4b0dbb5c85f805a3eadc.r2.dev/assets/shared/bg-dusk-trail.webp',
      'https://pub-afda1530811e4b0dbb5c85f805a3eadc.r2.dev/assets/shared/bg-day-trail.webp',
      'https://pub-afda1530811e4b0dbb5c85f805a3eadc.r2.dev/assets/khet-bacha/bg.webp',
    ],
  },
  {
    id: 'lowwhiskey-cards',
    title: 'Lowwhiskey Cards',
    category: 'Real-Time Multiplayer • Card Table',
    subtitle: 'Offline Solitaire & Real-Time Multiplayer Card Table',
    highlightMetric: '4 Card Games • 1–6 Players Real-Time',
    pmPhilosophy:
      'Casual card nights across devices break down on setup friction—accounts, cold-start server timeouts, and mismatched group sizes. Lowwhiskey pairs an instant zero-latency offline Klondike table with a player-count recommendation engine that matches 2–6 players to Court Piece, Rummy, or Bluff and spins up shareable 4-character rooms with AI bot seat filling.',
    engineeringArch:
      'Decoupled React 19 and TypeScript client backed by an authoritative Node.js, Express, and Socket.IO server. Klondike Solitaire runs 100% client-side, while multiplayer enforces server-side dealing, follow-suit and Rummy pure-sequence validation, per-socket hand sanitization, sessionStorage seat reconnection, and GET /health pre-warming for Render cold starts.',
    techStack: ['React 19', 'TypeScript', 'Socket.IO', 'Node.js', 'Express', 'Tailwind CSS'],
    liveUrl: 'https://lowwhiskey-cards.pages.dev/',
    githubUrl: 'https://github.com/therealrawat/lowwhiskey-cards',
    images: [
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/lowwhiskey-cards/lowwhiskey-card_Rummy.webp',
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/lowwhiskey-cards/lowwhiskey-card_home.webp',
      'https://pub-417b8147259c4472ab0f43e44681d434.r2.dev/portfolio/lowwhiskey-cards/lowwhiskey-card_sol.webp',
    ],
  },
  {
    id: 'echomap',
    title: 'EchoMap',
    category: 'Acoustic AI • Web Audio',
    subtitle: 'Diagnostic AI Speech & Spectrogram Engine',
    highlightMetric: 'Real-Time Acoustic Spectrogram',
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
    highlightMetric: 'Predictive Churn & Risk Scoring',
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
    a: 'Yes. Open to freelance builds and full-time roles (engineering and product) — building scalable systems while actively moving into product management.',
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

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedDemoId, setSelectedDemoId] = useState<string>(detailedProjects[1].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [featuredImgIdx, setFeaturedImgIdx] = useState<number>(1);

  const featuredProject = detailedProjects[0];
  const activeDemo =
    detailedProjects.find((p) => p.id === selectedDemoId) || detailedProjects[1];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-ink)] relative pt-28 pb-20 px-6 md:px-16 overflow-x-clip transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mb-12"
        >
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors duration-150 group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5" strokeWidth={1.5} />
            <ProximityText label="Back to portfolio" variant="label" containerRef={pageRef} />
          </button>
        </motion.div>

        {/* ─── 1. Hero Section ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-24"
        >
          <h1 className="text-4xl sm:text-6xl md:text-[64px] font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.04]">
            <ProximityText label="Full-stack & AI" variant="display" containerRef={pageRef} />
            <br />
            <ProximityText label="engineer for hire" variant="display" containerRef={pageRef} />
          </h1>

          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-sm sm:text-[15px] text-[var(--sc-ink-soft)] max-w-md leading-relaxed font-normal">
              <ProximityText
                label="I'm Priyanshu Rawat, a Senior Software Engineer (4+ years) — full-stack & AI engineer moving into product management. Open to freelance builds and full-time roles (engineering and product)."
                variant="body"
                containerRef={pageRef}
              />
            </p>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="self-start md:self-center group inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs sm:text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150 shrink-0 cursor-pointer"
            >
              <ProximityText label="Let's talk about your project" variant="label" containerRef={pageRef} />
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Horizontal Divider + Section Jump Links */}
          <div className="mt-12 pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-x-8 gap-y-3">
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
                className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors duration-150 cursor-pointer"
              >
                <ProximityText label={anchor.label} variant="label" containerRef={pageRef} />
                <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5" strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </motion.div>

        {/* ─── 2. Flagship Showcase ────────────────────────────────────────── */}
        <section id="selected-work" className="scroll-mt-24 mb-24">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[var(--sc-ink-soft)] mb-2">
                <ProximityText label="Flagship case study" variant="body" containerRef={pageRef} />
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.12]">
                <ProximityText label="Featured work" variant="heading" containerRef={pageRef} />
              </h2>
            </div>
            <span className="hidden sm:inline-block text-xs font-medium text-[var(--sc-ink-soft)]">
              <ProximityText label="Live production" variant="label" containerRef={pageRef} />
            </span>
          </div>

          {/* Browser-Framed Preview Window */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={() =>
              setFeaturedImgIdx((prev) => (prev + 1) % featuredProject.images.length)
            }
            className="group rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:shadow-none cursor-pointer"
          >
            {/* Minimal Browser Chrome */}
            <div className="px-4 py-3 border-b border-[var(--line)] bg-[var(--sc-canvas)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--line)]" />
              </div>
              <span className="text-xs text-[var(--sc-ink-soft)] truncate">
                <ProximityText
                  label={featuredProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  variant="label"
                  containerRef={pageRef}
                />
              </span>
              <div
                className="flex items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                {featuredProject.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Preview screen ${idx + 1} of ${featuredProject.images.length}`}
                    onClick={() => setFeaturedImgIdx(idx)}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${featuredImgIdx === idx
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Flagship Metadata Row */}
          <div className="mt-6 pb-12 border-b border-[var(--line)] flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="max-w-lg">
              <span className="text-xs font-medium text-[var(--sc-ink-soft)] block mb-2">
                <ProximityText label={featuredProject.category} variant="label" containerRef={pageRef} />
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[var(--sc-ink)] tracking-tight mb-2">
                <ProximityText label={featuredProject.title} variant="heading" containerRef={pageRef} />
              </h3>
              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                <ProximityText label={featuredProject.pmPhilosophy} variant="body" containerRef={pageRef} />
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 text-xs shrink-0">
              <span className="text-[var(--sc-ink-soft)]">
                <ProximityText
                  label={featuredProject.techStack.slice(0, 3).join(', ')}
                  variant="body"
                  containerRef={pageRef}
                />
              </span>
              <span className="text-[var(--sc-ink-soft)]">
                <ProximityText label={featuredProject.highlightMetric} variant="body" containerRef={pageRef} />
              </span>
              <div className="mt-2 flex items-center gap-4">
                {featuredProject.prdUrl && (
                  <a
                    href={featuredProject.prdUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors duration-150"
                  >
                    <FileText className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <ProximityText label="Read PRD" variant="label" containerRef={pageRef} />
                  </a>
                )}
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[var(--sc-ink)] hover:opacity-75 transition-opacity duration-150"
                >
                  <ProximityText label="Visit live site" variant="label" containerRef={pageRef} />
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 3. Services & Capabilities (Hairline Rows) ──────────────────── */}
        <section id="services" className="scroll-mt-24 mb-24">
          <span className="text-xs font-medium text-[var(--sc-ink-soft)] block mb-2">
            <ProximityText label="What I offer" variant="label" containerRef={pageRef} />
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.12] mb-10 max-w-md">
            <ProximityText label="Websites, applications" variant="heading" containerRef={pageRef} />
            <br />
            <ProximityText label="and the systems behind them" variant="heading" containerRef={pageRef} />
          </h2>

          <div className="border-t border-[var(--line)]">
            {serviceLines.map((service) => (
              <div
                key={service.title}
                className="py-6 border-b border-[var(--line)] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <h3 className="md:col-span-4 text-sm sm:text-[15px] font-medium text-[var(--sc-ink)]">
                  <ProximityText label={service.title} variant="subheading" containerRef={pageRef} />
                </h3>
                <p className="md:col-span-8 text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                  <ProximityText label={service.description} variant="body" containerRef={pageRef} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--sc-ink)] hover:opacity-75 transition-opacity duration-150 cursor-pointer"
            >
              <ProximityText label="Discuss what you need built" variant="label" containerRef={pageRef} />
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </button>
          </div>
        </section>

        {/* ─── 4. Demo Collection (Interactive Project Switcher) ────────────── */}
        <section id="demo-collection" className="scroll-mt-24 mb-24 pt-12 border-t border-[var(--line)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[var(--sc-ink-soft)] mb-2">
                <ProximityText label="System archive" variant="body" containerRef={pageRef} />
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.12]">
                <ProximityText label="Interactive demos" variant="heading" containerRef={pageRef} />
              </h2>
            </div>
            <p className="text-xs text-[var(--sc-ink-soft)] max-w-xs sm:text-right leading-relaxed">
              <ProximityText
                label="Select a project below to inspect its architecture, stack, and live build."
                variant="body"
                containerRef={pageRef}
              />
            </p>
          </div>

          {/* Interactive Stage */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)] p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-6">
                    <ProjectImageStack images={activeDemo.images} title={activeDemo.title} />
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--sc-ink-soft)]">
                        <ProximityText label={activeDemo.category} variant="label" containerRef={pageRef} />
                      </span>
                      <span className="text-xs font-medium text-[var(--sc-ink)]">
                        <ProximityText label={activeDemo.highlightMetric} variant="label" containerRef={pageRef} />
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold text-[var(--sc-ink)] tracking-tight">
                        <ProximityText label={activeDemo.title} variant="heading" containerRef={pageRef} />
                      </h3>
                      <p className="text-xs text-[var(--sc-ink-soft)] mt-1">
                        <ProximityText label={activeDemo.subtitle} variant="body" containerRef={pageRef} />
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed">
                      <ProximityText label={activeDemo.engineeringArch} variant="body" containerRef={pageRef} />
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {activeDemo.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)]"
                        >
                          <ProximityText label={tech} variant="label" containerRef={pageRef} />
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={activeDemo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs font-medium hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                      >
                        <ProximityText label="Live prototype" variant="label" containerRef={pageRef} />
                        <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      </a>

                      <a
                        href={activeDemo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-medium transition-colors duration-150"
                      >
                        <Github className="w-4 h-4 shrink-0 text-[var(--sc-ink-soft)]" strokeWidth={1.5} />
                        <ProximityText label="Source code" variant="label" containerRef={pageRef} />
                      </a>

                      {activeDemo.itchUrl && (
                        <a
                          href={activeDemo.itchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-medium transition-colors duration-150"
                        >
                          <ProximityText label="Play on itch.io" variant="label" containerRef={pageRef} />
                          <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--sc-ink-soft)]" strokeWidth={1.5} />
                        </a>
                      )}

                      {activeDemo.prdUrl && (
                        <a
                          href={activeDemo.prdUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-medium transition-colors duration-150"
                        >
                          <FileText className="w-4 h-4 shrink-0 text-[var(--sc-ink-soft)]" strokeWidth={1.5} />
                          <ProximityText label="Read PRD" variant="label" containerRef={pageRef} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Selector Pill Tabs Below Stage */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {detailedProjects.map((project) => {
              const isSelected = project.id === activeDemo.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedDemoId(project.id)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${isSelected
                    ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] border border-[var(--sc-accent)]'
                    : 'bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] border border-[var(--line)] hover:text-[var(--sc-ink)] hover:bg-[var(--surface-strong)]'
                    }`}
                >
                  <ProximityText label={project.title} variant="label" containerRef={pageRef} />
                </button>
              );
            })}
          </div>
        </section>

        {/* ─── 5. Project Questions (2-Column Expandable Accordion) ─────────── */}
        <section id="project-questions" className="scroll-mt-24 mb-24 pt-12 border-t border-[var(--line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.12]">
                <ProximityText label="Before we start" variant="heading" containerRef={pageRef} />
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
                      className="w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-[15px] font-medium text-[var(--sc-ink)] group-hover:opacity-80 transition-opacity duration-150">
                        <ProximityText label={item.q} variant="subheading" containerRef={pageRef} />
                      </span>
                      <span className="shrink-0 text-[var(--sc-ink-soft)] group-hover:text-[var(--sc-ink)] transition-colors duration-150">
                        {isOpen ? (
                          <Minus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        ) : (
                          <Plus className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-xs sm:text-sm text-[var(--sc-ink-soft)] leading-relaxed pr-8">
                            <ProximityText label={item.a} variant="body" containerRef={pageRef} />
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
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="py-16 text-center flex flex-col items-center"
        >
          <span className="text-xs font-medium text-[var(--sc-ink-soft)] mb-3">
            <ProximityText label="Next step" variant="label" containerRef={pageRef} />
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--sc-ink)] tracking-tight leading-[1.12] mb-4">
            <ProximityText label="Scope your next build" variant="heading" containerRef={pageRef} />
          </h2>
          <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] max-w-sm leading-relaxed mb-8">
            <ProximityText
              label="Whether you're hiring for a senior engineering role or scoping a custom build, let's start a conversation."
              variant="body"
              containerRef={pageRef}
            />
          </p>

          <a
            href="mailto:priyanshurawat.business@gmail.com"
            className="group inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs sm:text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
          >
            <ProximityText label="Start a conversation" variant="label" containerRef={pageRef} />
            <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </a>

          <span className="mt-4 text-xs text-[var(--sc-ink-soft)]">
            <ProximityText label="priyanshurawat.business@gmail.com" variant="label" containerRef={pageRef} />
          </span>
        </motion.section>
      </div>
    </div>
  );
}
