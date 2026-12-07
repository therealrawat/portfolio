/**
 * Monochrome brand accent & chrome palette constants shared by the 3D studio
 * Lightformers, material color transitions, and CSS --scene-accent highlights.
 */
export const BRAND_ACCENT = '#f8f7f4';
export const CHROME_DARK = '#141414';
export const CHROME_GRAPHITE = '#2c2c2e';
export const CHROME_SILVER = '#d6d5d0';
export const CHROME_LIGHT = '#f8f7f4';

export type StepLayout = 'hero' | 'center' | 'right' | 'left' | 'below';

export interface SceneStepConfig {
  id: string;
  eyebrow: string;
  headline: string;
  accentWord?: string;
  morphAccentWord?: string;
  subtext: string;
  ctaLabel?: string;
  layout: StepLayout;
  /**
   * Normalized scroll progress [enterStart, enterEnd, exitStart, exitEnd] within 0..1.
   * Consecutive steps overlap by ~0.03 so the next step crossfades in as the previous leaves.
   */
  timeRange: [number, number, number, number];
  logo: {
    xDesktop: number;
    yDesktop: number;
    xMobile: number;
    yMobile: number;
    z: number;
    rotX: number;
    rotY: number;
    rotZ: number;
    scale: number;
    opacity: number;
    /** Dark-theme material tint -> Light-theme material tint */
    colorDark: string;
    colorLight: string;
    emissiveIntensity: number;
    wireframe?: boolean;
  };
  glow: {
    xPercent: number;
    yPercent: number;
    opacity: number;
    scale: number;
  };
}

/**
 * Scroll progress (0..1) -> Scene Choreography Map:
 * - 0.00 - 0.17: Step 0 Hero ("I'm Priyanshu Rawat" / "A Sr. Software Engineer" morphing to
 *                "Wannabe Product Manager" on scroll 0.025..0.065), then blurs out 0.11..0.17.
 * - 0.13 - 0.26: Logo emerges at center (scale 0.3 -> 1, rotY -90deg -> 0).
 * - 0.24 - 0.43: Step 1 centered copy fades in/out while logo rotates ~120deg.
 * - 0.40 - 0.61: Step 2 logo moves LEFT, text on RIGHT; rotates ~360deg, dark chrome -> light accent.
 * - 0.58 - 0.79: Step 3 logo moves RIGHT, text on LEFT; wireframe pass then back to solid.
 * - 0.76 - 0.93: Step 4 logo centers and scales up, text sits below.
 * - 0.90 - 1.00: Logo translates upward off-screen, final text fades, pin releases to Selected Work.
 */
export const SCENE_STEPS: SceneStepConfig[] = [
  {
    id: 'hero',
    eyebrow: 'Senior Full-Stack & AI Engineer',
    headline: "I'm Priyanshu Rawat",
    accentWord: 'Sr. Software Engineer',
    morphAccentWord: 'wannabe Product Manager',
    subtext:
      'Architecting resilient microservices, interactive WebGL experiences, and AI-driven products moving from code to product strategy.',
    ctaLabel: 'Explore Selected Work',
    layout: 'hero',
    timeRange: [0.0, 0.0, 0.11, 0.17],
    logo: {
      xDesktop: 0,
      yDesktop: 0,
      xMobile: 0,
      yMobile: 0,
      z: 0,
      rotX: 0,
      rotY: -Math.PI / 2,
      rotZ: 0,
      scale: 0,
      opacity: 0,
      colorDark: CHROME_GRAPHITE,
      colorLight: CHROME_DARK,
      emissiveIntensity: 0,
    },
    glow: {
      xPercent: 50,
      yPercent: 46,
      opacity: 0.75,
      scale: 1.0,
    },
  },
  {
    id: 'step-1',
    eyebrow: '01 / Architecture',
    headline: 'Solving operational',
    accentWord: 'debt',
    subtext:
      'Replacing brittle legacy workflows with fault-tolerant APIs, deterministic pipelines, and crisp product interfaces.',
    layout: 'center',
    timeRange: [0.24, 0.29, 0.38, 0.43],
    logo: {
      xDesktop: 0,
      yDesktop: 0.05,
      xMobile: 0,
      yMobile: 0.65,
      z: 0,
      rotX: 0.1,
      rotY: (2 * Math.PI) / 3,
      rotZ: 0.04,
      scale: 1.0,
      opacity: 1,
      colorDark: '#3f3f42',
      colorLight: '#1c1c1e',
      emissiveIntensity: 0.08,
    },
    glow: {
      xPercent: 52,
      yPercent: 44,
      opacity: 0.65,
      scale: 1.1,
    },
  },
  {
    id: 'step-2',
    eyebrow: '02 / Intelligence',
    headline: 'Systems built to',
    accentWord: 'think',
    subtext:
      'Zero-retention LLM orchestration, multi-agent automation, and real-time telemetry engineered for measurable business value.',
    layout: 'right',
    timeRange: [0.4, 0.45, 0.56, 0.61],
    logo: {
      xDesktop: -1.65,
      yDesktop: 0,
      xMobile: 0,
      yMobile: 0.68,
      z: 0.15,
      rotX: -0.14,
      rotY: (2 * Math.PI) / 3 + Math.PI * 2,
      rotZ: -0.05,
      scale: 1.02,
      opacity: 1,
      colorDark: CHROME_LIGHT,
      colorLight: CHROME_SILVER,
      emissiveIntensity: 0.14,
    },
    glow: {
      xPercent: 28,
      yPercent: 50,
      opacity: 0.85,
      scale: 1.2,
    },
  },
  {
    id: 'step-3',
    eyebrow: '03 / Precision',
    headline: 'From wireframe to',
    accentWord: 'production',
    subtext:
      'Every interaction, shader, and API contract stripped down to its structural essence—then hardened for scale.',
    layout: 'left',
    timeRange: [0.58, 0.63, 0.74, 0.79],
    logo: {
      xDesktop: 1.65,
      yDesktop: 0,
      xMobile: 0,
      yMobile: 0.68,
      z: 0.1,
      rotX: 0.16,
      rotY: (2 * Math.PI) / 3 + Math.PI * 2 + Math.PI * 0.45,
      rotZ: 0.06,
      scale: 1.0,
      opacity: 1,
      colorDark: CHROME_LIGHT,
      colorLight: CHROME_DARK,
      emissiveIntensity: 0.12,
      wireframe: true,
    },
    glow: {
      xPercent: 72,
      yPercent: 48,
      opacity: 0.78,
      scale: 1.15,
    },
  },
  {
    id: 'step-4',
    eyebrow: '04 / Product Mindset',
    headline: 'Engineering meets',
    accentWord: 'strategy',
    subtext:
      'Partnering with founders and product teams to ship high-impact web apps from napkin sketch to production.',
    layout: 'below',
    timeRange: [0.76, 0.81, 0.88, 0.93],
    logo: {
      xDesktop: 0,
      yDesktop: 0.55,
      xMobile: 0,
      yMobile: 0.72,
      z: 0.2,
      rotX: 0,
      rotY: Math.PI * 4,
      rotZ: 0,
      scale: 1.18,
      opacity: 1,
      colorDark: CHROME_SILVER,
      colorLight: CHROME_DARK,
      emissiveIntensity: 0.1,
      wireframe: false,
    },
    glow: {
      xPercent: 50,
      yPercent: 38,
      opacity: 0.9,
      scale: 1.28,
    },
  },
];
