import { useRef, type RefObject } from 'react';
import SpotlightCard from './reactbits/SpotlightCard';
import SectionHeading from './SectionHeading';
import ProximityText from './ProximityText';

/* ─── Real Testimonials Only ─────────────────────────────────────────────── */

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  initials: string;
}

const realTestimonials: Testimonial[] = [
  {
    quote:
      'Priyanshu is very transparent with his communication. He has been incredibly accommodating and responsive to our constant evolving needs.',
    name: 'Martine Paul',
    title: 'Co-Founder at TechVenture',
    initials: 'MP',
  },
  {
    quote:
      'Priyanshu consistently ensures accuracy and reliability, driving significant project impact through both individual contributions and proactive peer reviews.',
    name: 'Manas K Biswas',
    title: 'Sr. Technical Architect at TestingXperts',
    initials: 'MB',
  },
  {
    quote:
      'Sincere, and a total powerhouse. PR is one of those rare developers who treats a side project with the same rigor as a Tier-1 product. A great guy to work with.',
    name: 'Rahul B',
    title: 'APM at AmEx',
    initials: 'RB',
  },
];

/* ─── Single Testimonial Card ────────────────────────────────────────────── */

  function TestimonialCard({
    item,
    sectionRef,
  }: {
    item: Testimonial;
    sectionRef: RefObject<HTMLElement | null>;
  }) {
    return (
      <SpotlightCard
        spotlightColor="rgba(var(--sc-ink-rgb), 0.06)"
        spotlightSize={280}
        className="p-6 md:p-7 flex flex-col justify-between group cursor-default transition-all duration-300"
      >
        {/* Quote Body */}
        <p className="text-sm md:text-[15px] font-normal text-[var(--sc-ink-soft)] leading-relaxed mb-6 group-hover:text-[var(--sc-ink)] transition-colors">
          <ProximityText label={`\u201C${item.quote}\u201D`} variant="body" containerRef={sectionRef} />
        </p>

        {/* Author Row */}
        <div className="flex items-center gap-3.5 pt-1">
          {/* Avatar Monogram */}
          <div className="w-10 h-10 rounded-full bg-[var(--sc-canvas)] border border-[var(--line)] flex items-center justify-center font-mono font-bold text-xs text-[var(--sc-ink)] shrink-0">
            <ProximityText label={item.initials} variant="label" containerRef={sectionRef} />
          </div>

          {/* Name & Title */}
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-[var(--sc-ink)] tracking-tight truncate transition-colors">
              <ProximityText label={item.name} variant="subheading" containerRef={sectionRef} />
            </span>
            <span className="text-xs text-[var(--sc-ink-soft)] truncate">
              <ProximityText label={item.title} variant="body" containerRef={sectionRef} />
            </span>
          </div>
        </div>
      </SpotlightCard>
    );
  }

  /* ─── Main Testimonials Component ────────────────────────────────────────── */

  export default function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    // Stagger order between columns so different testimonials lead each side
    const col1 = [realTestimonials[0], realTestimonials[1], realTestimonials[2]];
    const col2 = [realTestimonials[2], realTestimonials[0], realTestimonials[1]];

    // Duplicate for seamless 60fps infinite marquee loop
    const col1Items = [...col1, ...col1];
    const col2Items = [...col2, ...col2];

    return (
        <section
          ref={sectionRef}
          id="testimonials"
          className="py-28 md:py-32 px-6 md:px-20 bg-[var(--sc-canvas)] relative overflow-hidden transition-colors duration-300"
        >
          <div className="max-w-7xl mx-auto relative z-10">
            <SectionHeading
              eyebrow="Endorsements"
              title="PEER & CLIENT PROOF."
              className="mb-12 md:mb-14"
            />

            {/* 2-Column Marquee Stage (Column 1 flows Up, Column 2 flows Down) */}
            <div className="relative h-[580px] md:h-[620px] overflow-hidden">
              {/* Top Fade Gradient Mask */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 md:h-36 bg-gradient-to-b from-[var(--sc-canvas)] via-[var(--sc-canvas)]/85 to-transparent z-20" />

              {/* Bottom Fade Gradient Mask */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 md:h-36 bg-gradient-to-t from-[var(--sc-canvas)] via-[var(--sc-canvas)]/85 to-transparent z-20" />

              {/* Columns Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full max-w-5xl mx-auto">
                {/* Column 1: Flows UP */}
                <div className="overflow-hidden relative h-full">
                  <div className="flex flex-col gap-5 animate-marquee-up pause-marquee">
                    {col1Items.map((item, idx) => (
                  <TestimonialCard key={`col1-${item.name}-${idx}`} item={item} sectionRef={sectionRef} />
                    ))}
                  </div>
                </div>

                {/* Column 2: Flows DOWN */}
                <div className="overflow-hidden relative h-full hidden md:block">
                  <div className="flex flex-col gap-5 animate-marquee-down pause-marquee">
                    {col2Items.map((item, idx) => (
                  <TestimonialCard key={`col2-${item.name}-${idx}`} item={item} sectionRef={sectionRef} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        );
}
