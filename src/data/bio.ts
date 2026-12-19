export const PORTFOLIO_CONTEXT = {
  about: "Priyanshu Rawat is a Senior Software Engineer with over 4 years of experience — a full-stack & AI engineer moving into product management. Currently at TestingXperts, he drives end-to-end delivery of client-facing projects while building AI-powered internal tools. His approach is rooted in product thinking: identifying bottlenecks like data retrieval delays and orchestrating reliable engineering and AI workflows to solve them. Whether designing distributed microservices for enterprise clients or scoping PRDs and leading stakeholder demos, every line of code serves a clear business outcome. With an MCA (8.93 CGPA) and an Air Force Selection Board (1 AFSB) recommendation, he brings calm under ambiguity and ownership across Agile roadmapping and delivery.",

  pm_philosophy: "I believe in 'Engineering with Intent'. PRDs are the foundation of every successful product. My approach follows a structured methodology: Discovery → PRD → Architecture → Build → Iteration. This ensures we're solving the right problem with the right solution, validated through data-driven improvements.",

  projects: [
    {
      name: "Immoral Combat",
      tech: "Three.js, GSAP, WebGL, TypeScript, Tailwind CSS, Vite",
      pm_angle: "Engineered as an arcade-style, stress-relief fighting game offering visceral micro-sessions. Features Mortal Kombat-inspired metallic life meters, spiked timers, comical dialogue bubbles, dynamic fighter avatars, and instant K.O. physics.",
      engineering_angle: "Built with Three.js, GSAP, and TypeScript. Features procedural 3D fighter animation blending, real-time head-tracked speech bubbles, screen-space damage vignettes, sound fx, and optimized canvas rendering running at fluid 60 FPS."
    },
    {
      name: "SyncScripts",
      tech: "Gemini, React, TypeScript",
      pm_angle: "Solved Meeting Debt by automating transcript analysis. Professional teams in service-based and technical consulting firms face Information Overload post-meeting. SyncScripts transforms meeting transcripts into actionable insights, reducing context switching and improving team productivity.",
      engineering_angle: "Stateless architecture for data privacy. Built with React and TypeScript, leveraging Gemini 1.5 Flash for intelligent transcript analysis. The system processes meeting data securely without storing sensitive information, ensuring privacy while delivering powerful AI-driven insights."
    },
    {
      name: "AI Agent Orchestration Platform",
      tech: "Gemini AI, React, TypeScript, Google Cloud",
      pm_angle: "Engineering teams lose 40% of sprint capacity to manual operational tasks and context switching. This platform automates complex workflows, allowing engineers to focus on high-value work.",
      engineering_angle: "Built on Google Cloud with Gemini AI integration. Scalable architecture that orchestrates multiple AI agents to handle complex operational tasks, reducing manual overhead and improving team efficiency."
    },
    {
      name: "Intelligent PRD Generator",
      tech: "LLM Integration, Next.js, PostgreSQL, OpenAI",
      pm_angle: "Product managers spend 15+ hours per feature writing comprehensive PRDs from scratch. This tool automates PRD generation while maintaining quality and comprehensiveness.",
      engineering_angle: "Next.js application with PostgreSQL backend. Integrates multiple LLMs to generate structured PRDs based on product requirements, user stories, and technical specifications."
    },
    {
      name: "PulseCheck AI",
      tech: "Recharts, Gemini AI, Tailwind",
      pm_angle: "Predictive churn analysis to protect revenue. Product teams lack systematic way to identify at-risk customers before they churn.",
      engineering_angle: "Mapping LLM JSON outputs to dynamic data visualizations. Built with React, Recharts for analytics, and Gemini AI for predictive modeling. Real-time dashboard that transforms AI insights into actionable business intelligence."
    },
    {
      name: "Garhwali Dida",
      tech: "React 18, TypeScript, HTML5 Canvas 2D, Web Audio API, Tailwind CSS, Cloudflare Pages, itch.io",
      pm_angle: "A mobile-first 16-bit Pahadi retro arcade hub rooted in Garhwal, Uttarakhand culture featuring five playable games—Kafal Runner, Bhag Dida, Khet Bacha, Palayan, and Auli Downhill—unified by shared Kafal coin progression and a Dida/Dadi mascot switcher. Available on web (https://garhwali-dida.pages.dev/) and itch.io (https://priyanshurawat.itch.io/garhwali-dida).",
      engineering_angle: "Lazy-loaded GameModule architecture with clamped-dt requestAnimationFrame Canvas 2D engines isolated from React state, synthesized Web Audio chiptune SFX, Cloudflare R2 asset preloading, and localStorage save persistence."
    },
    {
      name: "Lowwhiskey Cards",
      tech: "React 19, TypeScript, Socket.IO, Node.js, Express, Tailwind CSS",
      pm_angle: "Eliminates casual card-night setup friction with instant offline Klondike Solitaire and a player-count recommendation engine that pairs 2–6 players with Court Piece, Rummy, or Bluff in shareable 4-character rooms with AI bot fill.",
      engineering_angle: "Decoupled React 19 + TypeScript client with an authoritative Node.js/Express/Socket.IO server enforcing server-side dealing, follow-suit and Rummy meld validation, per-socket hand sanitization, sessionStorage seat reconnection, and /health cold-start pre-warming."
    }
  ],

  tech_stack: "Modern web technologies: Angular, React, TypeScript, .NET, C#, AI/ML (OpenAI, Gemini), Cloud platforms (Google Cloud), and databases (MS SQL Server). Focus on scalable, maintainable architectures.",

  value_prop: "Bridging the gap between Engineering and Strategy. I combine product thinking with technical execution to build solutions that solve real operational problems. My work demonstrates understanding of both the 'why' (product strategy) and the 'how' (engineering implementation).",

  contact: {
    email: ["priyanshurawat.business@gmail.com", "therealrawat@gmail.com"],
    linkedin: "https://linkedin.com/in/rawat-priyanshu",
    instagram: "https://instagram.com/lowwhiskey",
    github: "https://github.com/therealrawat",
    availability: "Open to freelance builds and full-time roles (engineering and product)."
  },

  companies_and_clients: [
    { name: "Intermex", role: "Fintech & Money Transfer Remittance", type: "Client Project" },
    { name: "S&S Activewear", role: "Logistics, Wholesale Apparel & Distribution", type: "Client Project" },
    { name: "Premium Health US", role: "Urgent Care & Healthcare EHR Systems", type: "Client Project" },
    { name: "TestingXperts", role: "Digital Assurance, Microservices & AI Products", type: "Employer" },
    { name: "smartData Enterprises", role: "Enterprise Backend Modules & Healthcare Systems", type: "Employer" },
    { name: "RITES Ltd", role: "Transport Infrastructure & Professional Life Cycle", type: "Internship" }
  ]
};

export type SectionContext =
  | 'home'
  | 'projects'
  | 'mindset'
  | 'tech'
  | 'contact';

export function getContextForSection(section: SectionContext): string {
  switch (section) {
    case 'home':
      return `${PORTFOLIO_CONTEXT.about}\n\n${PORTFOLIO_CONTEXT.value_prop}`;
    case 'projects':
      return `Projects Context:\n${PORTFOLIO_CONTEXT.projects.map(p =>
        `- ${p.name}: ${p.pm_angle} ${p.engineering_angle}`
      ).join('\n\n')}`;
    case 'mindset':
      return PORTFOLIO_CONTEXT.pm_philosophy;
    case 'tech':
      return PORTFOLIO_CONTEXT.tech_stack;
    case 'contact': {
      const emailList = Array.isArray(PORTFOLIO_CONTEXT.contact.email)
        ? PORTFOLIO_CONTEXT.contact.email.join(', ')
        : PORTFOLIO_CONTEXT.contact.email;
      return `${PORTFOLIO_CONTEXT.about}\n\nContact Details:\n- Email: ${emailList}\n- LinkedIn: ${PORTFOLIO_CONTEXT.contact.linkedin}\n- Instagram: ${PORTFOLIO_CONTEXT.contact.instagram} (@lowwhiskey)\n- GitHub: ${PORTFOLIO_CONTEXT.contact.github}\n\nOpen to freelance builds and full-time roles (engineering and product).`;
    }
    default:
      return PORTFOLIO_CONTEXT.about;
  }
}

