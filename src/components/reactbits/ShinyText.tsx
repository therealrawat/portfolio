interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
}

export default function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = '',
}: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${disabled
        ? 'text-[var(--sc-ink)]'
        : 'animate-shine bg-[linear-gradient(110deg,var(--sc-ink-soft),45%,var(--sc-ink),55%,var(--sc-ink-soft))] bg-[length:250%_100%]'
        } ${className}`}
      style={{
        animationDuration,
      }}
    >
      {text}
    </span>
  );
}

