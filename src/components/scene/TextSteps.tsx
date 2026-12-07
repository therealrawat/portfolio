import type { MutableRefObject, RefObject } from 'react';
import { ArrowDownRight } from 'lucide-react';
import BlurText from '../reactbits/BlurText';
import { SCENE_STEPS, type SceneStepConfig } from './sceneSteps';

interface TextStepsProps {
  stepRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  heroRoleARef: RefObject<HTMLSpanElement | null>;
  heroRoleBRef: RefObject<HTMLSpanElement | null>;
  reducedMotion: boolean;
  onExploreClick: () => void;
}

function getLayoutClasses(layout: SceneStepConfig['layout']): string {
  switch (layout) {
    case 'hero':
      return 'items-center justify-center text-center px-6 md:px-16';
    case 'center':
      return 'items-end pb-20 md:items-center md:pb-0 justify-center text-center px-6 md:px-16';
    case 'right':
      return 'items-end pb-20 md:items-center md:pb-0 justify-center md:justify-end text-center md:text-left px-6 md:px-16 lg:px-24';
    case 'left':
      return 'items-end pb-20 md:items-center md:pb-0 justify-center md:justify-start text-center md:text-left px-6 md:px-16 lg:px-24';
    case 'below':
      return 'items-end pb-16 md:pb-20 justify-center text-center px-6 md:px-16';
  }
}

function getInnerWidthClasses(layout: SceneStepConfig['layout']): string {
  switch (layout) {
    case 'hero':
      return 'max-w-3xl mx-auto';
    case 'center':
    case 'below':
      return 'max-w-2xl mx-auto';
    case 'right':
    case 'left':
      return 'max-w-md md:w-[44%]';
  }
}

/**
 * Renders absolutely positioned editorial step overlays crossfaded by useScrollTimeline.
 * Uses ReactBits BlurText while preserving the portfolio's black & white palette.
 */
export default function TextSteps({
  stepRefs,
  heroRoleARef,
  heroRoleBRef,
  reducedMotion,
  onExploreClick,
}: TextStepsProps) {
  if (reducedMotion) {
    return (
      <div className="relative z-20 mx-auto max-w-5xl px-6 py-24 space-y-20">
        {SCENE_STEPS.map((step) => (
          <div key={step.id} className="max-w-2xl space-y-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--sc-ink)] leading-[1.02]">
              {step.headline}{' '}
              {step.accentWord && (
                <span className="block font-serif-accent italic font-normal text-[var(--sc-ink-soft)] mt-1">
                  {step.morphAccentWord
                    ? `${step.accentWord} → ${step.morphAccentWord}`
                    : step.accentWord}
                </span>
              )}
            </h2>
            <p className="text-base sm:text-lg text-[var(--sc-ink-soft)] font-light leading-relaxed">
              {step.subtext}
            </p>
            {step.ctaLabel && (
              <button
                type="button"
                onClick={onExploreClick}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[var(--sc-accent)] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[var(--sc-accent-ink)] transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <span>{step.ctaLabel}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {SCENE_STEPS.map((step, index) => {
        const isHero = step.layout === 'hero';
        return (
          <div
            key={step.id}
            className={`absolute inset-0 flex ${getLayoutClasses(step.layout)}`}
          >
            <div
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className={`space-y-4 sm:space-y-5 will-change-[transform,opacity,filter] ${getInnerWidthClasses(
                step.layout
              )}`}
              style={{
                opacity: isHero ? 1 : 0,
                visibility: isHero ? 'visible' : 'hidden',
                filter: isHero ? 'none' : 'blur(8px)',
              }}
            >
              {isHero ? (
                <div className="space-y-1 sm:space-y-2">
                  <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--sc-ink)] leading-[1.02]">
                    <BlurText
                      text={step.headline}
                      delay={55}
                      animateBy="words"
                      direction="bottom"
                      className="justify-center"
                    />
                  </h1>
                  {step.accentWord && (
                    <div className="grid place-items-center overflow-hidden py-1">
                      <span
                        ref={heroRoleARef}
                        className="col-start-1 row-start-1 font-serif-accent italic font-normal text-3xl sm:text-5xl md:text-[3.75rem] leading-[1.08] text-[var(--sc-ink-soft)] will-change-[transform,opacity,filter]"
                      >
                        {step.accentWord}
                      </span>
                      {step.morphAccentWord && (
                        <span
                          ref={heroRoleBRef}
                          className="col-start-1 row-start-1 font-serif-accent italic font-normal text-3xl sm:text-5xl md:text-[3.75rem] leading-[1.08] text-[var(--sc-ink)] will-change-[transform,opacity,filter]"
                          style={{
                            opacity: 0,
                            transform: 'translateY(16px)',
                            filter: 'blur(8px)',
                          }}
                        >
                          {step.morphAccentWord}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--sc-ink)] leading-[1.02]">
                  <span>{step.headline}</span>{' '}
                  {step.accentWord && (
                    <span className="font-serif-accent italic font-normal text-[var(--sc-ink-soft)] text-[1.12em]">
                      {step.accentWord}
                    </span>
                  )}
                </h2>
              )}

              <p className="text-sm sm:text-base md:text-lg text-[var(--sc-ink-soft)] font-light leading-relaxed max-w-xl mx-auto">
                {step.subtext}
              </p>

              {step.ctaLabel && (
                <div className="pt-2 pointer-events-auto">
                  <button
                    type="button"
                    onClick={onExploreClick}
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--sc-accent)] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--sc-accent-ink)] shadow-[0_12px_30px_rgba(var(--sc-ink-rgb),0.16)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                  >
                    <span>{step.ctaLabel}</span>
                    <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
