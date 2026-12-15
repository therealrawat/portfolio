import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react';
import { useTheme } from '../context/theme';
import { navigateTo } from '../utils/navigation';
import Ballpit, { type BallpitMaterial } from './reactbits/Ballpit';
import SplitFlapText from './reactbits/SplitFlapText';
import VariableProximity, { type VariableProximityFalloff } from './reactbits/VariableProximity';
import SectionHeading from './SectionHeading';
import ProximityText from './ProximityText';

type PhysicsMode = 'zero-g' | 'gravity' | 'rps';
type PaletteKey = 'monochrome' | 'crimson' | 'obsidian';

const MATERIALS: BallpitMaterial[] = ['satin', 'matte', 'gloss', 'frosted', 'metal'];

const PALETTES: Record<PaletteKey, { label: string; colors: string[] }> = {
  monochrome: {
    label: 'Monochrome',
    colors: ['#ffffff', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa'],
  },
  crimson: {
    label: 'Light RPS',
    colors: ['#f8f9fa', '#1a1a1a', '#a52c27'],
  },
  obsidian: {
    label: 'Obsidian',
    colors: ['#18181b', '#27272a', '#52525b', '#a1a1aa'],
  },
};

const FLAP_PRESETS = ['SHIP FAST', 'ZERO DEBT', 'AI NATIVE', 'PLAYGROUND'] as const;
const FALLOFFS: VariableProximityFalloff[] = ['gaussian', 'linear', 'exponential'];
const RADII = [90, 140, 210] as const;

export default function PlaygroundPage() {
  const { theme } = useTheme();
  const pageRef = useRef<HTMLDivElement>(null);
  const proximityBoxRef = useRef<HTMLDivElement>(null);

  // Experiment 01: Ballpit Sandbox
  const [material, setMaterial] = useState<BallpitMaterial>('satin');
  const [physicsMode, setPhysicsMode] = useState<PhysicsMode>('zero-g');
  const [paletteKey, setPaletteKey] = useState<PaletteKey>('monochrome');
  const [ballCount, setBallCount] = useState<number>(60);
  const [resetKey, setResetKey] = useState<number>(0);
  const [rpsCounts, setRpsCounts] = useState<[number, number, number]>([2, 2, 2]);
  const [rpsWinner, setRpsWinner] = useState<number | null>(null);

  // Experiment 02: Mechanical Split-Flap
  const [flapWord, setFlapWord] = useState<string>('PLAYGROUND');
  const [customFlapInput, setCustomFlapInput] = useState<string>('');

  // Experiment 03: Kinetic Variable Proximity
  const [falloff, setFalloff] = useState<VariableProximityFalloff>('gaussian');
  const [radius, setRadius] = useState<number>(140);

  const isDark = theme === 'dark';
  const isRps = physicsMode === 'rps';

  const handleModeChange = (nextMode: PhysicsMode) => {
    setPhysicsMode(nextMode);
    if (nextMode === 'rps') {
      setPaletteKey('crimson');
      setRpsCounts([2, 2, 2]);
      setRpsWinner(null);
    }
    setResetKey((k) => k + 1);
  };

  const handleFlapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customFlapInput
      .toUpperCase()
      .replace(/[^A-Z0-9 ]/g, '')
      .trim()
      .slice(0, 14);
    if (cleaned) {
      setFlapWord(cleaned);
    }
  };

  const activeColors = isRps ? PALETTES.crimson.colors : PALETTES[paletteKey].colors;
  const rpsLabels = ['White', 'Black', 'Red'] as const;

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[var(--sc-canvas)] text-[var(--sc-ink)] pt-28 sm:pt-32 pb-24 px-6 md:px-16 lg:px-20 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
        {/* Top Back Link & Editorial Header */}
        <div>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            onMouseUp={(e) => e.currentTarget.blur()}
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] transition-colors mb-10 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <ProximityText label="Back to Home" variant="label" containerRef={pageRef} />
          </button>

          <SectionHeading
            eyebrow="Creative Lab · Experiments"
            title="PLAYGROUND."
            description="Interaction design experiments I made while agents are mulling over other stuff."
            className="mb-0"
          />
        </div>

        {/* 01 / WebGL2 Ballpit Physics Sandbox */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[var(--line)] bg-[var(--sc-surface)]/70 overflow-hidden shadow-[0_20px_50px_rgba(var(--sc-ink-rgb),0.04)]"
        >
          {/* Controls Header */}
          <div className="p-6 sm:p-8 border-b border-[var(--line)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--sc-ink-soft)] font-bold">
                <span>01 / WebGL2 Physics</span>
                <span>·</span>
                <span>Instanced Raymarched Spheres</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--sc-ink)]">
                Ballpit Physics Sandbox
              </h2>
              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light">
                {isRps
                  ? 'Autonomous Rock-Paper-Scissors: Black beats White, Red beats Black, White beats Red.'
                  : 'Grab and throw spheres, hover to push with the cursor sphere, or click empty space to burst.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['zero-g', 'gravity', 'rps'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleModeChange(mode)}
                  className={`px-3.5 py-1.5 rounded-xl text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer border ${physicsMode === mode
                      ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] border-[var(--sc-accent)]'
                      : 'bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)] border-[var(--line)] hover:text-[var(--sc-ink)]'
                    }`}
                >
                  {mode === 'zero-g' ? 'Zero-G' : mode === 'gravity' ? 'Gravity Pit' : 'RPS Battle'}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setResetKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-semibold uppercase tracking-wider border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] hover:border-[var(--sc-ink)]/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Respawn</span>
              </button>
            </div>
          </div>

          {/* Sub-toolbar: Materials, Palettes, Density */}
          <div className="px-6 sm:px-8 py-4 border-b border-[var(--line)] bg-[var(--sc-canvas)]/60 flex flex-wrap items-center justify-between gap-4">
            {/* Material pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--sc-ink-soft)] mr-1.5">
                Finish:
              </span>
              {MATERIALS.map((mat) => (
                <button
                  key={mat}
                  type="button"
                  onClick={() => setMaterial(mat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] capitalize font-medium transition-colors cursor-pointer border ${material === mat
                      ? 'border-[var(--sc-ink)] bg-[var(--surface-strong)] text-[var(--sc-ink)]'
                      : 'border-transparent text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)]'
                    }`}
                >
                  {mat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!isRps && (
                <>
                  {/* Palette pills */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--sc-ink-soft)] mr-1">
                      Palette:
                    </span>
                    {(Object.keys(PALETTES) as PaletteKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPaletteKey(key)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer border ${paletteKey === key
                            ? 'border-[var(--sc-ink)] bg-[var(--surface-strong)] text-[var(--sc-ink)]'
                            : 'border-transparent text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)]'
                          }`}
                      >
                        {PALETTES[key].label}
                      </button>
                    ))}
                  </div>

                  {/* Sphere count */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--sc-ink-soft)] mr-1">
                      Count:
                    </span>
                    {[30, 60, 120].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setBallCount(c)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer border ${ballCount === c
                            ? 'border-[var(--sc-ink)] bg-[var(--surface-strong)] text-[var(--sc-ink)] font-semibold'
                            : 'border-transparent text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)]'
                          }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {isRps && (
                <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--sc-ink)]">
                  {rpsWinner !== null && (
                    <span className="px-2.5 py-0.5 rounded-full border border-[var(--line)] bg-[var(--sc-surface)] font-semibold uppercase tracking-wider text-[10px]">
                      {rpsLabels[rpsWinner]} wins
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#f8f9fa] ring-1 ring-[var(--line)]" />
                    {rpsCounts[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#1a1a1a] ring-1 ring-white/30" />
                    {rpsCounts[1]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#a52c27]" />
                    {rpsCounts[2]}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Live WebGL2 Canvas */}
          <div
            className={`relative h-[420px] sm:h-[500px] w-full ${isRps || (paletteKey === 'monochrome' && isDark)
                ? 'bg-[#0a0a0c]'
                : 'bg-[var(--sc-canvas)]'
              }`}
          >
            <Ballpit
              key={`${physicsMode}-${resetKey}`}
              count={isRps ? 6 : ballCount}
              colors={activeColors}
              material={material}
              minSize={isRps ? 0.52 : 0.42}
              maxSize={isRps ? 0.92 : 0.98}
              gravity={physicsMode === 'gravity' ? 0.52 : 0}
              friction={isRps ? 0.998 : 0.996}
              wallBounce={0.95}
              bounce={0.9}
              depth={2.2}
              drift={physicsMode === 'gravity' ? 0.06 : 0.4}
              followCursor={!isRps}
              cursorSize={0.95}
              grab={!isRps}
              clickEffect={isRps ? 'none' : 'burst'}
              lightColor="#ffffff"
              lightIntensity={1.15}
              exposure={1.04}
              shadows={0.62}
              intro={!isRps}
              rpsMode={isRps}
              maxCount={120}
              resetKey={resetKey}
              onRpsUpdate={(counts, winner) => {
                setRpsCounts(counts);
                setRpsWinner(winner);
              }}
            />
          </div>
        </motion.section>

        {/* 02 & 03 Grid: Split-Flap Board + Variable Proximity Typography */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 02 / Mechanical Split-Flap Board */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[var(--line)] bg-[var(--sc-surface)]/70 p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--sc-ink-soft)] font-bold">
                02 / Mechanical Display
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--sc-ink)]">
                Split-Flap Departure Board
              </h2>
              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light">
                Staggered character cycling inspired by analog airport boards. Pick a preset or type your own phrase.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--sc-canvas)] px-4 py-8 flex items-center justify-center overflow-hidden">
              <SplitFlapText
                words={[flapWord]}
                flipDuration={0.055}
                stagger={0.03}
                charset="alphanumeric"
                flipsPerChar={4}
                order="left"
                align="center"
                tileStyle="board"
                tileColor={isDark ? '#18181b' : '#1a1a1a'}
                textColor={isDark ? '#e4e4e7' : '#f8f9fa'}
                glare={0.16}
                depth={0.65}
                tileRadius={8}
                gap="clamp(3px, 0.6vw, 6px)"
                fontSize="clamp(20px, 3vw, 34px)"
                loop={false}
                padTo={14}
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {FLAP_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setFlapWord(preset)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${flapWord === preset
                        ? 'bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] border-[var(--sc-accent)] font-semibold'
                        : 'bg-[var(--sc-canvas)] text-[var(--sc-ink-soft)] border-[var(--line)] hover:text-[var(--sc-ink)]'
                      }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form onSubmit={handleFlapSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={customFlapInput}
                  onChange={(e) => setCustomFlapInput(e.target.value)}
                  maxLength={14}
                  placeholder="TYPE CUSTOM WORD..."
                  aria-label="Custom split-flap text"
                  className="flex-1 rounded-xl border border-[var(--line)] bg-[var(--sc-canvas)] px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-[var(--sc-ink)] placeholder:text-[var(--sc-ink-soft)]/60 focus:outline-none focus:border-[var(--sc-ink)]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[var(--sc-accent)] text-[var(--sc-accent-ink)] text-xs font-bold uppercase tracking-widest transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Flip
                </button>
              </form>
            </div>
          </motion.section>

          {/* 03 / Kinetic Variable Typography */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[var(--line)] bg-[var(--sc-surface)]/70 p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[var(--sc-ink-soft)] font-bold">
                03 / Kinetic Typography
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--sc-ink)]">
                Variable Axis Proximity
              </h2>
              <p className="text-xs sm:text-sm text-[var(--sc-ink-soft)] font-light">
                Move your cursor across the specimen below to warp font weight, optical size, scale, and lift in real time.
              </p>
            </div>

            <div
              ref={proximityBoxRef}
              className="rounded-2xl border border-[var(--line)] bg-[var(--sc-canvas)] px-6 py-12 flex items-center justify-center text-center select-none overflow-hidden"
            >
              <VariableProximity
                label="ENGINEERING WITH INTENT"
                containerRef={proximityBoxRef}
                fromFontVariationSettings="'wght' 300, 'opsz' 14"
                toFontVariationSettings="'wght' 900, 'opsz' 48"
                radius={radius}
                falloff={falloff}
                scale={1.18}
                lift={-3}
                className="text-2xl sm:text-3xl md:text-4xl tracking-tight text-[var(--sc-ink)] leading-tight"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--sc-ink-soft)] mr-1">
                  Falloff:
                </span>
                {FALLOFFS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFalloff(f)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] capitalize font-medium border transition-colors cursor-pointer ${falloff === f
                        ? 'border-[var(--sc-ink)] bg-[var(--surface-strong)] text-[var(--sc-ink)]'
                        : 'border-transparent text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)]'
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--sc-ink-soft)] mr-1">
                  Radius:
                </span>
                {RADII.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRadius(r)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors cursor-pointer ${radius === r
                        ? 'border-[var(--sc-ink)] bg-[var(--surface-strong)] text-[var(--sc-ink)] font-semibold'
                        : 'border-transparent text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)]'
                      }`}
                  >
                    {r}px
                  </button>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* Bottom Cross-Link Banner */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)]/55 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-[var(--sc-ink-soft)] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Builds</span>
            </div>
            <p className="text-sm sm:text-base text-[var(--sc-ink)] font-medium">
              Want to see how these experiments ship inside production apps?
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('projects')}
            className="group shrink-0 inline-flex items-center gap-2 rounded-xl bg-[var(--sc-accent)] px-5 py-3 text-xs font-bold uppercase tracking-widest text-[var(--sc-accent-ink)] transition-transform hover:scale-[1.02] cursor-pointer self-start sm:self-center"
          >
            <span>Explore Case Studies</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
