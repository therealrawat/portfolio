import { useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import ProximityText from './ProximityText';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  rightSlot?: ReactNode;
  className?: string;
  descriptionClassName?: string;
}

/**
 * Shared architectural section header used across all landing page sections
 * so eyebrow rules, display typography scale, and entrance motion remain uniform.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  rightSlot,
  className = 'mb-14 md:mb-16',
  descriptionClassName = 'text-sm sm:text-base text-[var(--sc-ink-soft)] max-w-2xl mt-5 leading-relaxed font-light',
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}
    >
      <div>
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-[var(--sc-ink-soft)] mb-5 font-bold">
          <span className="w-12 h-[1px] bg-[var(--line)]" />
          <ProximityText label={eyebrow} variant="label" containerRef={containerRef} />
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[var(--sc-ink)] tracking-tighter leading-[1.02]">
          <ProximityText label={title} variant="heading" containerRef={containerRef} />
        </h2>

        {description && (
          <p className={descriptionClassName}>
            <ProximityText label={description} variant="body" containerRef={containerRef} />
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
