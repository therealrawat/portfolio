/**
 * Generates an organic, multi-harmonic water-fluid clip-path polygon animation
 * for smooth View Transition theme reveals.
 */

const POLYGON_POINTS = 96;
const KEYFRAME_STEPS = 64;

/** Smooth S-curve blended with gentle fluid momentum for an unhurried spread. */
function easeFluid(t: number): number {
  const smoothstep = t * t * (3 - 2 * t);
  const softEaseOut = 1 - Math.pow(1 - t, 2.1);
  return smoothstep * 0.65 + softEaseOut * 0.35;
}

/**
 * Builds WAAPI clip-path keyframes forming a slow, undulating liquid wavefront
 * radiating from (originX, originY) to cover (vw, vh).
 */
export function buildFluidClipKeyframes(
  originX: number,
  originY: number,
  vw: number,
  vh: number
): string[] {
  const endRadius = Math.hypot(Math.max(originX, vw - originX), Math.max(originY, vh - originY));
  // Overshoot slightly so inward wave troughs still clear all viewport corners at t = 1
  const maxRadius = endRadius * 1.18;
  const seedPhase = (originX * 0.013 + originY * 0.017) % (Math.PI * 2);
  const keyframes: string[] = [];

  for (let step = 0; step <= KEYFRAME_STEPS; step++) {
    const t = step / KEYFRAME_STEPS;
    const baseR = easeFluid(t) * maxRadius;
    // Waves rise gently mid-spread and calm completely as they reach the edges
    const waveEnvelope = t === 0 ? 0 : Math.sin(Math.PI * Math.min(1, t));
    const points: string[] = [];

    for (let i = 0; i < POLYGON_POINTS; i++) {
      const theta = (i / POLYGON_POINTS) * Math.PI * 2;
      const harmonic =
      0.08 * Math.sin(3 * theta + t * 3.8 + seedPhase) +
        0.048 * Math.cos(5 * theta - t * 5.2 - seedPhase * 0.6) +
        0.022 * Math.sin(7 * theta + t * 6.8 + seedPhase * 1.3);

      const r = t === 0 ? 0 : Math.max(0, baseR * (1 + waveEnvelope * harmonic));
      const px = originX + Math.cos(theta) * r;
      const py = originY + Math.sin(theta) * r;
      points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
    }

    keyframes.push(`polygon(${points.join(', ')})`);
  }

  return keyframes;
}
