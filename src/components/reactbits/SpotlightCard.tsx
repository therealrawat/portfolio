import { useRef, useState, type ReactNode, type MouseEvent as ReactMouseEvent } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  spotlightColor?: string;
  spotlightSize?: number;
  onClick?: () => void;
}

export default function SpotlightCard({
  children,
  className = '',
  contentClassName = '',
  spotlightColor = 'rgba(var(--sc-ink-rgb), 0.06)',
  spotlightSize = 340,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState<number>(0);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--sc-surface)]/85 backdrop-blur-md transition-all duration-300 hover:border-[var(--sc-ink)]/35 hover:bg-[var(--sc-surface)] hover:shadow-[0_12px_32px_rgba(var(--sc-ink-rgb),0.08)] ${className}`}
    >
      {/* Border Glow Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(${spotlightSize * 0.7}px circle at ${position.x}px ${position.y}px, rgba(var(--sc-ink-rgb), 0.28), transparent 70%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />

      {/* Surface Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(${spotlightSize}px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />

      {/* Content */}
      <div className={`relative z-10 h-full w-full ${contentClassName}`}>{children}</div>
    </div>
  );
}

