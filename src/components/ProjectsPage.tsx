import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Layers,
  Cpu,
  ExternalLink,
} from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import DecryptedText from './reactbits/DecryptedText';
import ProjectImageStack from './reactbits/ProjectImageStack';
import { navigateTo } from '../utils/navigation';

interface DetailedProject {
  id: string;
  title: string;
  subtitle: string;
  highlightMetric: string;
  pmPhilosophy: string;
  engineeringArch: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  images: [string, string, string];
}

const detailedProjects: DetailedProject[] = [
  {
    id: 'immoral-combat',
    title: 'Immoral Combat',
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
    id: 'syncscripts',
    title: 'SyncScripts',
    subtitle: 'Zero-Retention AI Meeting Intelligence',
    highlightMetric: '75% Faster Post-Call Synthesis',
    pmPhilosophy:
      'Solved Meeting Debt and post-call information overload. Rather than forcing teams into 30-minute recap sessions, SyncScripts automatically extracts structured decisions, blocker registries, and assigned action items.',
    engineeringArch:
      'Stateless, ephemeral client-side pipeline built with React and TypeScript. Integrates Gemini 1.5 Flash for high-throughput context processing with strict zero data-retention guarantees.',
    techStack: ['Gemini 1.5 Flash', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify Edge'],
    liveUrl: 'https://syncscripts.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss1.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss3.png',
      'https://pub-fb31e6086d984a29beb2f72346b229ec.r2.dev/images/ss2.png',
    ],
  },
  {
    id: 'agent-orchestrator',
    title: 'AI Agent Orchestrator',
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
    subtitle: 'Diagnostic AI Speech & Spectrogram Engine',
    highlightMetric: 'Sub-50ms Real-Time Acoustic Feedback',
    pmPhilosophy:
      'Replaces subjective language pronunciation grading with deterministic visual feedback. Acoustic anomaly analysis gives language learners immediate visual cues on phonetic nuances.',
    engineeringArch:
      'Real-time Web Audio API signal processing pipeline coupled with spectrogram frequency mapping. Analyzes acoustic wave nodes and highlights accent deviations with low latency.',
    techStack: ['Web Audio API', 'React', 'TypeScript', 'Canvas 2D', 'Tailwind CSS'],
    liveUrl: 'https://echo-map.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: '4her',
    title: '4Her Health',
    subtitle: 'Predictive Wellness with Zero-Tracking Dignity',
    highlightMetric: '100% Client-Side Private Encryption',
    pmPhilosophy:
      'Sensitive biological data should never sit in centralized corporate databases. Engineered predictive wellness tools that prioritize individual data privacy without sacrificing algorithmic accuracy.',
    engineeringArch:
      'Fully client-side forecasting engine leveraging IndexedDB and the Web Cryptography API. Runs cyclical predictive algorithms directly in the browser with zero external server storage.',
    techStack: ['React', 'TypeScript', 'IndexedDB', 'Web Crypto API', 'Tailwind CSS'],
    liveUrl: 'https://the4her.netlify.app/',
    githubUrl: 'https://github.com/therealrawat',
    images: [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'pulsecheck',
    title: 'PulseCheck AI',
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

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-ink)] relative pt-28 pb-24 px-6 md:px-16 overflow-hidden transition-colors duration-300">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Navigation Breadcrumb / Back Action */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--sc-surface)] hover:border-[var(--sc-ink)]/40 hover:bg-[var(--surface-strong)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] text-xs font-semibold transition-all group cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 text-[var(--sc-ink)]" />
            <span>Back to Portfolio</span>
          </button>
        </motion.div>

        {/* Hero Title & Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[var(--sc-ink-soft)] mb-4 font-bold">
            <span className="w-12 h-[1px] bg-[var(--line)]" />
            Case Studies & Systems
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[var(--sc-ink)] tracking-tighter mb-6">
            <DecryptedText
              text="ARCHITECTED PROJECTS."
              speed={35}
              maxIterations={8}
              encryptedClassName="text-[var(--sc-ink-soft)]"
            />
          </h1>
          <p className="text-lg md:text-xl text-[var(--sc-ink-soft)] max-w-3xl font-light leading-relaxed">
            A comprehensive catalog of production systems, AI agent workflows, and full-stack platforms engineered for low latency, zero data-retention privacy, and measurable business impact.
          </p>
        </motion.div>

        {/* Projects Deep Dive Cards */}
        <div className="flex flex-col gap-8 mb-16">
          {detailedProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
            >
              <SpotlightCard
                spotlightColor="rgba(var(--sc-ink-rgb), 0.06)"
                spotlightSize={400}
                className="p-6 sm:p-8 md:p-10 rounded-2xl w-full"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
                  {/* Left Side: Interactive 3D Image Stack */}
                  <div className="w-full flex flex-col justify-center">
                    <div className="w-full h-56 sm:h-64 md:h-72">
                      <ProjectImageStack
                        images={project.images}
                        title={project.title}
                      />
                    </div>
                  </div>

                  {/* Right Side: Narrative, Engineering, Metrics & Links */}
                  <div className="w-full flex flex-col justify-between">
                    <div>
                      {/* Header Row */}
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <h3 className="text-2xl sm:text-3xl font-black text-[var(--sc-ink)] tracking-tight">
                          {project.title}
                        </h3>
                        <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink)] font-bold shrink-0">
                          {project.highlightMetric}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm font-mono text-[var(--sc-ink-soft)] mb-6">
                        {project.subtitle}
                      </p>

                      {/* PM Angle */}
                      <div className="mb-4 p-3.5 rounded-xl bg-[var(--sc-canvas)] border border-[var(--line)]">
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--sc-ink)] mb-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          <span>Product Problem & Strategy</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light leading-relaxed">
                          {project.pmPhilosophy}
                        </p>
                      </div>

                      {/* Engineering Architecture */}
                      <div className="mb-6 p-3.5 rounded-xl bg-[var(--sc-canvas)] border border-[var(--line)]">
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--sc-ink)] mb-1.5">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Engineering Implementation</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light leading-relaxed">
                          {project.engineeringArch}
                        </p>
                      </div>
                    </div>

                    {/* Tech stack and Action Buttons */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 pt-4 border-t border-[var(--line)]">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] hover:opacity-90 text-xs font-bold transition-all shadow-sm cursor-pointer"
                        >
                          <span>Live Prototype</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--sc-canvas)] hover:border-[var(--sc-ink)]/40 hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-semibold transition-all"
                        >
                          <Github className="w-3.5 h-3.5 text-[var(--sc-ink-soft)]" />
                          <span>Source Code</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom Connect Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 sm:p-10 rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)] relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--sc-ink-soft)] font-bold block mb-2">
                Need a Custom System Built?
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[var(--sc-ink)] tracking-tight mb-2">
                Let&apos;s engineer your next milestone.
              </h3>
              <p className="text-sm text-[var(--sc-ink-soft)] font-light max-w-xl">
                From technical discovery and PRD writing to distributed microservices and LLM orchestrations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:priyanshurawat.business@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--sc-accent)] hover:opacity-90 text-[var(--sc-accent-ink)] text-xs font-bold transition-all shadow-[0_8px_20px_rgba(var(--sc-ink-rgb),0.14)]"
              >
                <span>Initiate Discussion</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--sc-canvas)] hover:border-[var(--sc-ink)]/40 hover:bg-[var(--surface-strong)] text-[var(--sc-ink)] text-xs font-semibold transition-all cursor-pointer"
              >
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

