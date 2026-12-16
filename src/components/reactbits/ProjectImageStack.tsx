import { useState, useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface ProjectImageStackProps {
  images: [string, string, string]; // [backLeft, frontCenter, backRight]
  title: string;
}

export default function ProjectImageStack({ images, title }: ProjectImageStackProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Subtle 3D tilt tracking cursor
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 24,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const springConfig = {
    type: 'spring' as const,
    stiffness: 260,
    damping: 22,
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-52 sm:h-60 rounded-xl bg-[var(--surface-strong)] border border-[var(--line)] flex items-center justify-center overflow-hidden p-3 select-none perspective-[1000px]"
      style={{
        background: 'radial-gradient(ellipse at 50% 25%, rgba(var(--sc-ink-rgb), 0.03) 0%, var(--surface-strong) 100%)',
      }}
    >
      {/* Subtle Ambient Glow */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[var(--sc-ink)]/[0.03] blur-2xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'
          }`}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
      >
        {/* 1. Back-Left Card (Side-by-side upper left) */}
        <motion.div
          animate={{
            x: isHovered ? -6 : 0,
            y: isHovered ? -4 : 0,
            opacity: isHovered ? 0.94 : 0.78,
          }}
          transition={springConfig}
          className="absolute top-2 left-2 sm:left-3 w-[50%] h-[72%] rounded-lg overflow-hidden border border-[var(--line)] bg-[var(--sc-surface)] shadow-sm z-10"
        >
          <img
            src={images[0]}
            alt={`${title} preview left`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* 2. Back-Right Card (Side-by-side upper right) */}
        <motion.div
          animate={{
            x: isHovered ? 6 : 0,
            y: isHovered ? -4 : 0,
            opacity: isHovered ? 0.94 : 0.78,
          }}
          transition={springConfig}
          className="absolute top-2 right-2 sm:right-3 w-[50%] h-[72%] rounded-lg overflow-hidden border border-[var(--line)] bg-[var(--sc-surface)] shadow-sm z-10"
        >
          <img
            src={images[2]}
            alt={`${title} preview right`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* 3. Center-Foreground Card (Lower-middle overlapping both background cards) */}
        <motion.div
          animate={{
            y: isHovered ? -6 : 0,
          }}
          transition={springConfig}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[66%] sm:w-[62%] h-[78%] rounded-lg overflow-hidden border border-[var(--sc-ink)]/15 bg-[var(--sc-canvas)] shadow-md z-20 transition-colors duration-150"
        >
          <img
            src={images[1]}
            alt={`${title} primary preview`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </motion.div>
    </div>
  );
}
